/* The advisor. Two halves:
   1. Suggestions worked out here in the browser: score a day against the plan targets, try every small
      change (add, swap, take out) and keep the ones that help most. Nothing is sent anywhere.
   2. The question for the AI (api/gemini.php), and the check on what comes back: only changes that
      name a real day, meal and food are ever shown, and none is applied without a click. */

const NEVER_SUGGEST = new Set(['ginger', 'garlic_clove', 'lemon', 'lime', 'onion', 'fried_potatoes', 'croissant', 'mini_croissant_7days', 'milka_choco_croissant',
  'milka_choco_croissant_vanilla', 'bio_cookie', 'nesquik_cereal', 'lion_cereal', 'cheerios_cereal', 'classic_cereal', 'cereal', 'kabanosy', 'kabanosy_poultry', 'breakfast_kabanos', 'hot_dog', 'bacon',
  'sausage_link', 'salami', 'pepperoni_bell', 'shawarma', 'chicken_fillet_raw', 'pork_loin_raw', 'pork_neck_raw', 'butter', 'sour_cream', 'whipped_cream_spray',
  'fantasia_stars', 'fantasia_balls', 'fantasia_milk_choc', 'danio_chocolate', 'cream_cheese', 'dried_apricots',
  'quinoa', 'lentils', 'chickpeas', 'tofu', 'tempeh']);
const GOOD_SNACKS = new Set(['almonds', 'walnuts', 'cashews', 'pistachios', 'mixed_nuts', 'protein_bar']);
const suggestable = f => !f.own && !NEVER_SUGGEST.has(f.id) && (['Fruits', 'Vegetables', 'Grains', 'Protein', 'Dairy'].includes(f.cat) || GOOD_SNACKS.has(f.id));
function fits(f, slot) {
  const tags = MEAL_TAGS[f.id];
  if (tags) return tags.includes(SLOT_MEAL[slot]) || (slot === 'Morning' && GOOD_SNACKS.has(f.id));
  if (f.cat === 'Vegetables') return slot !== 'Morning';
  return f.cat === 'Fruits' && slot === 'Morning';
}

/* What a food is on the plate. The advisor never puts a second starch or a second main into a meal. */
function role(id) {
  const f = foodIndex.get(id);
  if (!f) return '';
  if (f.cat === 'Meals') return 'starch main';
  if (f.cat === 'Grains' || /potato/.test(id)) return 'starch';
  return f.cat === 'Protein' && f.p >= 5 ? 'main' : '';
}

/* How far a day is from the targets. 0 is on target; about 1 is badly off. */
function dayCost(ids, T) {
  const s = totals(ids);
  const off = Math.abs(s.cal - T.cal) / T.cal;
  let cost = 3 * Math.max(0, off - 0.03);
  if (T.p) cost += 2.2 * Math.max(0, (T.p - s.p) / T.p);
  if (T.f) cost += 0.9 * Math.max(0, (s.f - T.f) / T.f) + 0.3 * Math.max(0, (T.f - s.f) / T.f);
  if (T.c) cost += 0.4 * Math.abs(s.c - T.c) / T.c;
  return cost + 0.1 * Math.max(0, 5 - plantCount(ids));
}

/* What stands out about a day, as text keys with numbers. */
function dayFindings(ids, T) {
  if (!T || !ids.length) return [];
  const s = totals(ids), out = [];
  const gap = Math.round(T.cal - s.cal);
  if (gap > T.cal * 0.05) out.push(['kcalUnder', gap]);
  if (-gap > T.cal * 0.05) out.push(['kcalOver', -gap]);
  if (T.p && T.p - s.p > T.p * 0.08) out.push(['protUnder', Math.round(T.p - s.p)]);
  if (T.f && s.f - T.f > T.f * 0.15) out.push(['fatOver', Math.round(s.f - T.f)]);
  if (plantCount(ids) < 4) out.push(['plantsLow', plantCount(ids)]);
  return out;
}

/* Similar foods for a swap: same group, close in calories and protein, right for the meal. */
function swapsFor(id, slot, limit) {
  if (String(id).startsWith('combo:')) return dishSwaps(id, slot).slice(0, limit);
  const cur = foodIndex.get(id);
  if (!cur) return [];
  return allFoods.filter(f => f.id !== baseId(id) && f.cat === cur.cat).map(f => {
    const tags = MEAL_TAGS[f.id];
    const score = Math.abs(f.cal - cur.cal) / Math.max(cur.cal, 60) + 0.6 * Math.abs(f.p - cur.p) / Math.max(cur.p, 5) + (!tags || tags.includes(SLOT_MEAL[slot]) ? 0 : 1.5);
    return { id: f.id, score, cal: f.cal - cur.cal, p: f.p - cur.p };
  }).sort((a, b) => a.score - b.score).slice(0, limit);
}

/* Whole dishes for a meal, and the ones closest to a planned dish. */
const dishesFor = slot => COMBOS.filter(c => (c.meals || []).includes(SLOT_MEAL[slot])).map(c => 'combo:' + c.id);
function dishSwaps(id, slot) {
  const cur = itemOf(id);
  if (!cur) return [];
  return dishesFor(slot).filter(x => x !== id).map(x => { const i = itemOf(x); return { id: x, cal: i.cal - cur.cal, p: i.p - cur.p }; })
    .sort((a, b) => Math.abs(a.cal) + 4 * Math.abs(a.p) - Math.abs(b.cal) - 4 * Math.abs(b.p));
}
/* A day that is on target needs no fixing, but may want a change: other dishes that keep it on target,
   the ones not planned this week first, one per meal in turn. */
function dishIdeas(days, day, T, limit) {
  const week = new Set(DAYS.flatMap(d => dayIds(days[d])));
  const perSlot = SLOTS.map(slot => days[day][slot].filter(id => dishesFor(slot).includes(id)).slice(0, 1).flatMap(id => dishSwaps(id, slot)
    .map(s => ({ op: 'swap', day, slot, id, to: s.id, qty: 1 }))
    .filter(ch => { const copy = { [day]: clone(days[day]) }; return applyTo(copy, ch) && !dayFindings(dayIds(copy[day]), T).length; })
    .sort((a, b) => week.has(a.to) - week.has(b.to))));
  const out = [], used = new Set();
  for (let n = 0; n < 12 && out.length < limit; n++) for (const list of perSlot) {
    const ch = list[n];
    if (ch && !used.has(ch.to) && out.length < limit) { used.add(ch.to); out.push(ch); }
  }
  return out;
}

/* Foods the visitor already plans, most frequent first. The advisor prefers them. */
function usualFoods(days) {
  const n = new Map();
  for (const d of DAYS) for (const id of new Set(dayIds(days[d]))) if (itemOf(id)) n.set(id, (n.get(id) || 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}

/* The best small changes for one day. avoid: food ids not to bring in (used to keep a week varied). */
function suggestDay(days, day, T, limit, avoid) {
  const d = days[day], all = dayIds(d);
  if (!T || !all.length) return [];
  const start = dayCost(all, T);
  const have = new Set(singles(all).map(baseId));
  const usual = new Set(usualFoods(days).map(baseId));
  const tries = [];
  const consider = ch => {
    const copy = { [day]: clone(d) };
    if (!applyTo(copy, ch)) return;
    const gain = start - dayCost(dayIds(copy[day]), T);
    const brings = ch.to || (ch.op === 'add' && ch.id);
    const taste = brings ? (usual.has(baseId(brings)) ? 0.05 : 0) - (avoid && avoid.has(baseId(brings)) ? 0.5 : 0) : 0;
    if (gain > 0.04) tries.push({ ...ch, gain: gain + taste });
  };
  for (const slot of SLOTS) {
    const plate = singles(d[slot]).map(role).join(' ');
    const clash = f => role(f.id) && role(f.id).split(' ').some(r => plate.includes(r));
    if (d[slot].length) for (const f of allFoods) if (suggestable(f) && fits(f, slot) && !have.has(f.id) && !clash(f)) consider({ op: 'add', day, slot, id: f.id, qty: 1 });
    for (const { id, qty } of grouped(d[slot])) {
      if (qty > 1 || totals(all).cal > T.cal) consider({ op: 'remove', day, slot, id, qty: 1 });
      const f = foodIndex.get(id);
      if (!f) continue;
      if (qty <= 3) for (const s of swapsFor(id, slot, 12)) if (!have.has(s.id) && suggestable(foodIndex.get(s.id))) consider({ op: 'swap', day, slot, id, to: s.id, qty });
      // a bigger or smaller portion of what is already there
      if (f.portion && qty === 1) for (const p of f.portions) {
        const k = p.g / f.portion.g;
        if (k !== 1 && k >= 0.5 && k <= 2) consider({ op: 'swap', day, slot, id, to: p === defaultPortion(f) ? baseId(id) : baseId(id) + '@' + p.k, qty: 1 });
      }
    }
  }
  tries.sort((a, b) => b.gain - a.gain);
  // keep them different from each other: no food twice, no more than one of the same kind of change per meal
  const out = [], seen = new Set();
  for (const c of tries) {
    const group = (foodIndex.get(c.to || c.id) || {}).cat;
    const kind = c.to && baseId(c.to) === baseId(c.id) ? 'portion' : c.op;
    const keys = [baseId(c.id), c.to && baseId(c.to), kind + c.slot, kind + group].filter(Boolean);
    if (keys.some(k => seen.has(k))) continue;
    keys.forEach(k => seen.add(k));
    out.push(c);
    if (out.length >= limit) break;
  }
  return out;
}

/* A week of changes: the best one or two for each day that is off, without leaning on one food. */
function suggestWeek(days, T) {
  const work = clone(days), used = new Map(), out = [];
  for (const day of DAYS) for (let round = 0; round < 2; round++) {
    if (!dayFindings(dayIds(work[day]), T).length) break;
    const avoid = new Set([...used].filter(([, n]) => n > 1).map(([id]) => id));
    const [best] = suggestDay(work, day, T, 1, avoid);
    if (!best) break;
    applyTo(work, best);
    const food = baseId(best.to || best.id);
    if (best.op !== 'remove' && food !== baseId(best.to ? best.id : '')) used.set(food, (used.get(food) || 0) + 1);
    out.push(best);
  }
  return out;
}
/* The main dish planned on the most days, when that is 4 or more. */
function mostRepeated(days) {
  let top = null;
  for (const id of usualFoods(days)) {
    const f = foodIndex.get(id);
    if (!f || !['Protein', 'Meals'].includes(f.cat) || f.cal < 180) continue;
    const n = DAYS.filter(d => dayIds(days[d]).some(x => baseId(x) === baseId(id))).length;
    if (n >= 4 && (!top || n > top.n)) top = { id, n };
  }
  return top;
}

/* ---------- the AI side ---------- */
const MEAL_WORD = { Morning: 'breakfast', Afternoon: 'lunch', Night: 'dinner' };
const WORD_MEAL = { breakfast: 'Morning', lunch: 'Afternoon', dinner: 'Night' };

/* The plan and the foods the AI may use, as short lines. Only what is on screen: no ticks, no history. */
function aiContext(monday, day, question) {
  const days = weekDays(monday), T = planTargets();
  const lines = ['Selected day: ' + day + '. Week of ' + monday + '.'];
  if (T) lines.push(`Daily targets: ${T.cal} kcal, protein ${T.p} g, carbs ${T.c} g, fat ${T.f} g.`);
  lines.push('PLAN (food ids, xN = count):');
  for (const d of DAYS) {
    const s = totals(dayIds(days[d]));
    lines.push(d + ': ' + SLOTS.map(m => MEAL_WORD[m] + ' [' + grouped(days[d][m]).map(g => g.id + (g.qty > 1 ? ' x' + g.qty : '')).join(', ') + ']').join(' ')
      + ` = ${Math.round(s.cal)} kcal P${Math.round(s.p)} C${Math.round(s.c)} F${Math.round(s.f)}`);
  }
  lines.push('FOODS (id|name|kcal|protein|carbs|fat per serving):');
  const ids = new Set([...usualFoods(days), ...searchWords(question), ...SLOTS.flatMap(dishesFor), ...allFoods.filter(suggestable).map(f => f.id)]);
  let size = lines.join('\n').length;
  for (const id of ids) {
    const i = itemOf(id), f = foodIndex.get(id);
    if (!i) continue;
    const row = [id, i.combo ? comboIndex.get(id.slice(6)).label : f.name + (f.portion ? ' ' + f.portion.n + f.portion.u : ''), Math.round(i.cal), Math.round(i.p), Math.round(i.c), Math.round(i.f)].join('|');
    size += row.length + 1;
    if (size > 11500) break; // the server cuts at 12,000
    lines.push(row);
  }
  return lines.join('\n');
}
const searchWords = q => q.split(/[^\p{L}]+/u).filter(w => w.length > 3).flatMap(w => searchFoods(w, 4));

/* Keep only proposals that are real: known day, meal and food, and for swap/remove a food that is there. */
function checkProposals(raw, days) {
  if (!Array.isArray(raw)) return [];
  const out = [], work = clone(days);
  for (const c of raw.slice(0, 14)) {
    if (!c || !['add', 'remove', 'swap'].includes(c.op) || !DAYS.includes(c.day) || !WORD_MEAL[c.meal]) continue;
    const slot = WORD_MEAL[c.meal], here = work[c.day][slot];
    const ch = { op: c.op, day: c.day, slot, id: String(c.food || ''), qty: Math.min(6, Math.max(1, Math.round(Number(c.qty)) || 1)) };
    if (c.op !== 'add' && !here.includes(ch.id)) { const near = here.find(x => baseId(x) === baseId(ch.id)); if (!near) continue; ch.id = near; }
    if (!knownId(ch.id)) continue;
    if (c.op === 'swap') { ch.to = String(c.to || ''); if (!knownId(ch.to) || ch.to === ch.id) continue; }
    if (c.op === 'remove') ch.qty = Math.min(ch.qty, here.filter(x => x === ch.id).length);
    if (applyTo(work, ch)) out.push(ch);
  }
  return out;
}

/* Ask the server. Resolves to {text, changes, followups} or {error: 'limit' | 'fail'}. */
async function askAi(question, history, monday, day, signal) {
  try {
    const res = await fetch('api/gemini.php', {
      method: 'POST', signal, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history, context: aiContext(monday, day, question), language: LANG_NAMES[lang] }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.text) return { error: res.status === 429 ? 'limit' : 'fail' };
    return { text: String(data.text), changes: checkProposals(data.changes, weekDays(monday)), followups: (Array.isArray(data.followups) ? data.followups : []).filter(s => typeof s === 'string' && s.trim()).slice(0, 3) };
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    return { error: 'fail' };
  }
}
