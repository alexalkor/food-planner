/* The planner's data and rules, no page code: foods, portions, totals, the saved plan, undo.
   Loaded by js/boot.js after the data files. Also loaded by tests/planner.test.mjs. */
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SLOTS = ['Morning', 'Afternoon', 'Night']; // shown as Breakfast, Lunch, Dinner
const SLOT_MEAL = { Morning: 'Breakfast', Afternoon: 'Lunch', Night: 'Dinner' };

/* ---------- browser storage (may be blocked or full) ---------- */
let storageWorks = true;
function readStore(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v === null ? fallback : v; } catch (e) { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { storageWorks = false; }
}

/* ---------- language ---------- */
let lang = (() => { try { return localStorage.getItem('ifc_lang_v1') || 'en'; } catch (e) { return 'en'; } })();
if (!LANGS.includes(lang)) lang = 'en';
function t(key, vars) {
  const row = STRINGS[key];
  let s = row ? row[LANGS.indexOf(lang)] : key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
  return s;
}

/* ---------- foods and portions ----------
   A food's own cal/p/c/f are its default portion (d:1). Every other portion is a virtual food
   "id@key" scaled by grams, so plans, combos and totals only ever hold ids. */
const PORTION_UNITS = {
  en:{pc:['pc','pcs','pcs'], slice:['slice','slices','slices'], egg:['egg','eggs','eggs'], stick:['stick','sticks','sticks'],
      bar:['bar','bars','bars'], tablet:['bar','bars','bars'], row:['row','rows','rows'], cup:['cup','cups','cups'],
      can:['can','cans','cans'], tsp:['tsp','tsp','tsp'], tbsp:['tbsp','tbsp','tbsp'], sachet:['sachet','sachets','sachets'],
      pack:['pack','packs','packs'], bunch:['bunch','bunches','bunches'], g:['g','g','g'], ml:['ml','ml','ml']},
  pl:{pc:['szt.','szt.','szt.'], slice:['plaster','plastry','plastrów'], egg:['jajko','jajka','jajek'], stick:['szt.','szt.','szt.'],
      bar:['baton','batony','batonów'], tablet:['tabliczka','tabliczki','tabliczek'], row:['rząd','rzędy','rzędów'], cup:['kubek','kubki','kubków'],
      can:['puszka','puszki','puszek'], tsp:['łyżeczka','łyżeczki','łyżeczek'], tbsp:['łyżka','łyżki','łyżek'], sachet:['saszetka','saszetki','saszetek'],
      pack:['opakowanie','opakowania','opakowań'], bunch:['pęczek','pęczki','pęczków'], g:['g','g','g'], ml:['ml','ml','ml']},
  ru:{pc:['шт.','шт.','шт.'], slice:['ломтик','ломтика','ломтиков'], egg:['яйцо','яйца','яиц'], stick:['шт.','шт.','шт.'],
      bar:['батончик','батончика','батончиков'], tablet:['плитка','плитки','плиток'], row:['ряд','ряда','рядов'], cup:['стаканчик','стаканчика','стаканчиков'],
      can:['банка','банки','банок'], tsp:['ч.л.','ч.л.','ч.л.'], tbsp:['ст.л.','ст.л.','ст.л.'], sachet:['пакетик','пакетика','пакетиков'],
      pack:['упаковка','упаковки','упаковок'], bunch:['пучок','пучка','пучков'], g:['г','г','г'], ml:['мл','мл','мл']},
  uk:{pc:['шт.','шт.','шт.'], slice:['скибочка','скибочки','скибочок'], egg:['яйце','яйця','яєць'], stick:['шт.','шт.','шт.'],
      bar:['батончик','батончики','батончиків'], tablet:['плитка','плитки','плиток'], row:['ряд','ряди','рядів'], cup:['стаканчик','стаканчики','стаканчиків'],
      can:['банка','банки','банок'], tsp:['ч.л.','ч.л.','ч.л.'], tbsp:['ст.л.','ст.л.','ст.л.'], sachet:['пакетик','пакетики','пакетиків'],
      pack:['упаковка','упаковки','упаковок'], bunch:['пучок','пучки','пучків'], g:['г','г','г'], ml:['мл','мл','мл']},
};
const num = v => (Number.isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : 0);
function cleanCustomFood(f) {
  if (!f || typeof f.id !== 'string' || !/^custom_[\w-]+$/.test(f.id) || typeof f.name !== 'string' || !f.name.trim()) return null;
  return { id: f.id, name: f.name.slice(0, 60), emoji: String(f.emoji || '🍽️').slice(0, 8), cat: String(f.cat || 'Custom').slice(0, 30), cal: num(f.cal), p: num(f.p), c: num(f.c), f: num(f.f), own: true };
}
const readCustomFoods = () => { const list = readStore('ifc_custom_foods_v1', []); return (Array.isArray(list) ? list : []).map(cleanCustomFood).filter(Boolean); };
let customFoods = readCustomFoods();
let allFoods, foodIndex;
const comboIndex = new Map(COMBOS.map(c => [c.id, c]));

const baseId = id => String(id).split('@')[0];
const defaultPortion = f => (f && f.portions ? f.portions.find(p => p.d) || f.portions[0] : null);
const r1 = n => Math.round(n * 10) / 10;
function indexFoods() {
  allFoods = [...BUILTIN_FOODS, ...customFoods];
  foodIndex = new Map();
  for (const f of [...allFoods, ...storeFoods]) {
    const def = defaultPortion(f);
    foodIndex.set(f.id, def ? { ...f, portion: def } : f);
    if (!def) continue;
    for (const p of f.portions) {
      if (p === def) continue;
      const k = p.g / def.g;
      const n = f.n && Object.fromEntries(Object.entries(f.n).map(([key, v]) => [key, Math.round(v * k * 100) / 100]));
      foodIndex.set(f.id + '@' + p.k, { ...f, id: f.id + '@' + p.k, cal: r1(f.cal * k), p: r1(f.p * k), c: r1(f.c * k), f: r1(f.f * k), n, portion: p, base: f.id });
    }
  }
}
/* Packaged products from shops (data/products.js), about three thousand. They can be searched, planned and shared like any food,
   but the lists of basic foods, the suggestions and the swaps do not use them. id: "pl_" + barcode, so a plan survives a new export. */
const fold = s => s.toLowerCase().replace(/ł/g, 'l').replace(/ё/g, 'е').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
let storeFoods = [];
function readProducts(P) {
  const k1 = (v, g) => r1(v * g / 100);
  storeFoods = P.rows.split('\n').map(row => {
    const [code, name, brand, kind, shops, cal, p, c, f, fiber, portion] = row.split('|');
    const [cat, emoji, usual] = P.kinds[kind], g = Number(portion) || usual, u = cat === 'Drinks' || (emoji === '🥛' && usual === 250) ? 'ml' : 'g';
    const stores = [...shops].map(x => P.stores[parseInt(x, 36)]);
    return { id: 'pl_' + code, name, brand, stores, emoji, cat, cal: k1(cal, g), p: k1(p, g), c: k1(c, g), f: k1(f, g), n: fiber === '' ? undefined : { fiber: k1(fiber, g) },
      portions: [{ k: 'usual', n: g, u, g, d: 1 }, ...[50, 100, 200].filter(x => x !== g).map(x => ({ k: x + 'g', n: x, u, g: x }))], key: ' ' + fold([name, brand, ...stores].join(' ')) };
  });
}
if (typeof PRODUCTS !== 'undefined') readProducts(PRODUCTS);
indexFoods();
function loadCustomFoods() { customFoods = readCustomFoods(); indexFoods(); }
function saveCustomFoods() { writeStore('ifc_custom_foods_v1', customFoods.map(({ own, ...f }) => f)); indexFoods(); }

function portionLabel(p) {
  const forms = (PORTION_UNITS[lang] || PORTION_UNITS.en)[p.u] || [p.u, p.u, p.u];
  const n = p.n === 0.5 ? '½' : p.n === 0.25 ? '¼' : String(p.n);
  return n + '\u00a0' + (p.n <= 1 ? forms[0] : Number.isInteger(p.n) && p.n <= 4 ? forms[1] : forms[2]);
}
function foodName(f) { return (NAME_TRANSLATIONS[lang] && NAME_TRANSLATIONS[lang][baseId(f.id)]) || f.name; }
function comboName(c) { return (COMBO_LABEL_TRANSLATIONS[lang] && COMBO_LABEL_TRANSLATIONS[lang][c.id]) || c.label; }
/* The same name in shorter and shorter forms, for a place with one line: "Omelette with beans, corn and bell pepper",
   "Omelette with beans", "Omelette". "and" counts only after "with", so "Tuna and potato salad" is never just "Tuna". */
function shorterNames(s) {
  const joins = /,? (?:with|z|ze|с|со|з|зі|із) | \+ |: /g, ands = /(?:,| and | i | и | та | й | і ).*$/;
  const cuts = [...s.matchAll(joins)].map(m => m.index), out = [];
  [...cuts, s.length].forEach((end, n) => { const from = n ? cuts[n - 1] + 1 : end; out.unshift(s.slice(0, end), s.slice(0, from) + s.slice(from, end).replace(ands, '')); });
  return [...new Set(out)];
}
const shortName = s => s.replace(/\s*\([^)]*\)/g, '').trim() || s;

/* One planned item: a food, a portion of it, or a combo. null when the id is unknown. */
function itemOf(id) {
  if (String(id).startsWith('combo:')) {
    const c = comboIndex.get(id.slice(6));
    if (!c) return null;
    const parts = c.items.map(i => foodIndex.get(i)).filter(Boolean);
    const sum = k => parts.reduce((a, f) => a + f[k], 0);
    // every food the dish is named after: `show` when it has more in it than its name says
    const pics = [...new Set([c.emoji, ...(c.show || c.items).map(i => (foodIndex.get(i) || {}).emoji)].filter(Boolean))];
    return { id, name: comboName(c), short: comboName(c), detail: '', emoji: pics[0] || '🍽️', pics: pics.join(''), cal: sum('cal'), p: sum('p'), c: sum('c'), f: sum('f'), combo: true };
  }
  const f = foodIndex.get(id);
  if (!f) return null;
  const name = foodName(f);
  return { id, name, short: shortName(name), detail: f.portion ? portionLabel(f.portion) : (name.match(/\(([^)]*)\)/) || [, ''])[1].replace(/(\d)(g|ml|г|мл)$/, '$1\u00a0$2'), emoji: f.emoji, cal: f.cal, p: f.p, c: f.c, f: f.f, cat: f.cat, brand: f.brand, stores: f.stores };
}
const itemLabel = (id, qty) => { const i = itemOf(id); return i ? i.short + (qty > 1 ? ' ×' + qty : '') : t('removed'); };
function totals(ids) {
  const s = { cal: 0, p: 0, c: 0, f: 0 };
  for (const id of ids) { const i = itemOf(id); if (i) { s.cal += i.cal; s.p += i.p; s.c += i.c; s.f += i.f; } }
  return s;
}
/* "Boiled egg" three times becomes one row with a count, in the order it was added. */
function grouped(ids) {
  const m = new Map();
  for (const id of ids) m.set(id, (m.get(id) || 0) + 1);
  return [...m].map(([id, qty]) => ({ id, qty }));
}
const singles = ids => ids.flatMap(id => (String(id).startsWith('combo:') ? (comboIndex.get(id.slice(6)) || { items: [] }).items : [id]));
/* Extra nutrients are known for some foods only. Unknown is never counted as zero, so sums are "at least". */
function knownSum(ids, key) {
  let sum = 0, known = 0;
  for (const id of singles(ids)) { const f = foodIndex.get(id); if (f && f.n && typeof f.n[key] === 'number') { sum += f.n[key]; known++; } }
  return { sum, known };
}
const NOT_A_PLANT_PORTION = new Set(['potato', 'boiled_potatoes', 'fried_potatoes', 'ginger', 'garlic_clove', 'lemon', 'lime', 'olive', 'olive_green']);
const plantCount = ids => new Set(singles(ids).map(baseId).filter(id => { const f = foodIndex.get(id); return f && (f.cat === 'Fruits' || f.cat === 'Vegetables') && !NOT_A_PLANT_PORTION.has(id); })).size;

/* ---------- targets (data/plan.js) ---------- */
function planTargets() {
  const g = PLAN.targets || {};
  if (!(Number(g.kcal) > 0)) return null;
  const part = (pct, per) => (Number(pct) > 0 ? Math.round(g.kcal * pct / 100 / per) : null);
  return { cal: Number(g.kcal), p: part(g.protein_pct, 4), c: part(g.carbs_pct, 4), f: part(g.fat_pct, 9) };
}

/* ---------- dates: a week is named by its Monday, "YYYY-MM-DD" in local time ---------- */
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fromIso = s => new Date(s + 'T12:00:00');
function addDays(s, n) { const d = fromIso(s); d.setDate(d.getDate() + n); return iso(d); }
const mondayOf = d => addDays(iso(d), -((d.getDay() + 6) % 7));
const dayNameOf = d => DAYS[(d.getDay() + 6) % 7];
const dateOf = (monday, day) => addDays(monday, DAYS.indexOf(day));

/* ---------- the plan ----------
   A week the visitor never touched follows the published plan (data/plan.js) and is not stored.
   The first change to a week stores the visitor's own copy: {basis, days}. */
const clone = x => JSON.parse(JSON.stringify(x));
const emptyDay = () => ({ Morning: [], Afternoon: [], Night: [] });
const emptyDays = () => Object.fromEntries(DAYS.map(d => [d, emptyDay()]));
function publishedDays(monday) {
  const over = (PLAN.weeks || []).find(w => w.start === monday);
  return Object.fromEntries(DAYS.map(d => [d, clone({ ...emptyDay(), ...((over && over.days && over.days[d]) || PLAN.template[d] || {}) })]));
}
const knownId = id => typeof id === 'string' && !!itemOf(id);
/* Anything read from storage or from a shared link goes through here. */
function cleanDays(raw, keepUnknown) {
  const out = emptyDays();
  for (const d of DAYS) for (const s of SLOTS) {
    const list = raw && raw[d] && raw[d][s];
    if (Array.isArray(list)) out[d][s] = list.filter(id => typeof id === 'string' && id.length < 120 && (keepUnknown || knownId(id))).slice(0, 60);
  }
  return out;
}
const sameDays = (a, b) => JSON.stringify(cleanDays(a, true)) === JSON.stringify(cleanDays(b, true));
const isEmptyDays = days => DAYS.every(d => SLOTS.every(s => days[d][s].length === 0));

const WEEKS_KEY = 'food_weeks_v2';
const isMonday = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && fromIso(s).getDay() === 1;
/* A meal in a saved week that still equals an earlier published plan is not the visitor's own choice, so it moves on to
   the current plan. Meals they changed stay. Past weeks stay as they were. */
function followPlan(all) {
  const now = mondayOf(new Date()), key = list => [...(list || [])].sort().join();
  for (const [monday, w] of Object.entries(all)) {
    if (monday < now || w.basis >= PLAN.updated) continue;
    const fresh = publishedDays(monday);
    for (const d of DAYS) for (const s of SLOTS) if (w.days[d][s].length && (PLAN.previous || []).some(p => p[d] && key(p[d][s]) === key(w.days[d][s]))) w.days[d][s] = fresh[d][s];
    if (sameDays(w.days, fresh)) delete all[monday];
  }
  return all;
}
let weeks = loadWeeks();
function loadWeeks() {
  const saved = readStore(WEEKS_KEY, null);
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    return followPlan(Object.fromEntries(Object.entries(saved).filter(([k, w]) => isMonday(k) && w && w.days).map(([k, w]) => [k, { basis: String(w.basis || ''), days: cleanDays(w.days, true) }])));
  }
  // First visit after the redesign: bring over weeks 1-4 of the old planner. The old entry is left as it is.
  const old = readStore('ifc_allweeks_v1', null) || [readStore('ifc_week_v3', null)].filter(Boolean);
  const out = {};
  if (Array.isArray(old)) old.slice(0, 4).forEach((w, i) => {
    const days = cleanDays(w, true);
    if (i > 0 && isEmptyDays(days)) return;
    out[addDays(mondayOf(new Date()), 7 * i)] = { basis: '', days };
  });
  followPlan(out);
  if (Object.keys(out).length) writeStore(WEEKS_KEY, out);
  return out;
}
const weekDays = monday => (weeks[monday] ? weeks[monday].days : publishedDays(monday));
const isOwn = monday => !!weeks[monday];
const dayIds = d => SLOTS.flatMap(s => d[s]);

/* Every change goes through change(): it keeps the last 30 states for undo, then saves.
   It returns the undo entry, or null when nothing changed. */
const undoStack = [];
function change(fn) {
  const before = JSON.stringify(weeks);
  fn();
  // a week that is the same as the published plan again follows it again
  for (const [monday, w] of Object.entries(weeks)) if (w.basis >= PLAN.updated && sameDays(w.days, publishedDays(monday))) delete weeks[monday];
  if (JSON.stringify(weeks) === before) return null;
  const entry = { before };
  undoStack.push(entry);
  if (undoStack.length > 30) undoStack.shift();
  writeStore(WEEKS_KEY, weeks);
  return entry;
}
function undo() {
  const entry = undoStack.pop();
  if (!entry) return null;
  weeks = JSON.parse(entry.before);
  writeStore(WEEKS_KEY, weeks);
  return entry;
}
function ownDays(monday) { // call inside change()
  if (!weeks[monday]) weeks[monday] = { basis: PLAN.updated || '', days: publishedDays(monday) };
  return weeks[monday].days;
}

/* ---------- changes the advisor proposes: {op: add|remove|swap, day, slot, id, to, qty} ---------- */
function applyTo(days, ch) {
  const list = days[ch.day][ch.slot];
  if (ch.op === 'add') { list.push(...Array(ch.qty).fill(ch.id)); return true; }
  const at = list.indexOf(ch.id);
  if (at < 0) return false;
  if (ch.op === 'remove') {
    for (let n = 0; n < ch.qty; n++) { const i = list.lastIndexOf(ch.id); if (i >= 0) list.splice(i, 1); }
    return true;
  }
  days[ch.day][ch.slot] = [...list.slice(0, at), ...Array(ch.qty).fill(ch.to), ...list.slice(at).filter(id => id !== ch.id)];
  return true;
}
function applyChanges(monday, list) {
  let done = [];
  const entry = change(() => { const days = ownDays(monday); done = list.filter(ch => applyTo(days, ch)); });
  return { done, entry };
}
/* What a change does to its day: {cal, p} */
function effectOf(days, ch) {
  const before = totals(days[ch.day][ch.slot]);
  const copy = clone(days);
  if (!applyTo(copy, ch)) return null;
  const after = totals(copy[ch.day][ch.slot]);
  return { cal: after.cal - before.cal, p: after.p - before.p };
}

/* ---------- search: ignores accents and case, matches the local and the English name ---------- */
function searchFoods(q, limit) {
  const words = fold(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const rank = (names, extra) => {
    let best = 0;
    for (const n of names.map(fold)) {
      if (!words.every(w => n.includes(w))) continue;
      best = Math.max(best, n.startsWith(words[0]) ? 3 : words.every(w => (' ' + n).includes(' ' + w)) ? 2 : 1);
    }
    return best || (words.every(w => extra.includes(w)) ? 0.5 : 0);
  };
  const found = [];
  for (const f of allFoods) { const s = rank([foodName(f), f.name], fold(t(f.cat) + ' ' + f.cat)); if (s) found.push({ id: f.id, s }); }
  for (const c of COMBOS) { const s = rank([comboName(c), c.label], ''); if (s) found.push({ id: 'combo:' + c.id, s: s - 0.6 }); }
  const basic = found.sort((a, b) => b.s - a.s), shop = [];
  for (const f of storeFoods) if (words.every(w => f.key.includes(w))) shop.push({ id: f.id, s: (f.key.startsWith(' ' + words[0]) ? 2 : 0) + (words.every(w => f.key.includes(' ' + w)) ? 1 : 0) });
  shop.sort((a, b) => b.s - a.s); // equal ones stay in the order of the file: the most looked-up first
  // basic foods first, but at least half of the places go to shop products when there are any
  const own = basic.slice(0, Math.max(limit - shop.length, Math.ceil(limit / 2)));
  return [...own, ...shop.slice(0, limit - own.length)].map(x => x.id);
}

/* ---------- a week inside a link ---------- */
function weekToHash(days) {
  const s = JSON.stringify(DAYS.map(d => SLOTS.map(m => days[d][m].filter(id => knownId(id) && !id.startsWith('custom_')))));
  return 'week=' + btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function weekFromHash(hash) {
  const m = /^#?week=([\w-]{8,20000})$/.exec(hash || '');
  if (!m) return null;
  try {
    const a = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')))));
    const days = cleanDays(Object.fromEntries(DAYS.map((d, i) => [d, Object.fromEntries(SLOTS.map((s, j) => [s, a[i] && a[i][j]]))])));
    return isEmptyDays(days) ? null : days;
  } catch (e) { return null; }
}
