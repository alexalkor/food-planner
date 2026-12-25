/* The page: side menu, one search-and-ask field, the day, the week, dialogs.
   Everything is drawn from `ui` and the plan in js/core.js. Text always goes in as text, never as HTML. */

/* ---------- small helpers ---------- */
const $ = id => document.getElementById(id);
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'text') el.textContent = v;
    else if (k === 'vars') for (const n in v) el.style.setProperty(n, v[n]);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(2).filter(x => x !== null && x !== undefined && x !== false));
  return el;
}
const fill = (el, ...kids) => el.replaceChildren(...kids.flat(2).filter(x => x !== null && x !== undefined && x !== false));
const ICONS = {
  menu: 'M4 7h16M4 12h16M4 17h16', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', check: 'M5 12.5l4.5 4.5L19 7.5',
  left: 'M14.5 5.5L8 12l6.5 6.5', right: 'M9.5 5.5L16 12l-6.5 6.5', down: 'M6 9.5l6 6 6-6', up: 'M12 19V6M6.5 11.5L12 6l5.5 5.5', dots: 'M5 12h.01M12 12h.01M19 12h.01', swap: 'M4 8h14l-3.5-3.5M20 16H6l3.5 3.5',
  spark: 'M12 3.5c.7 4.9 3.1 7.300 8 8-4.900.7-7.300 3.100-8 8-.7-4.900-3.100-7.300-8-8 4.900-.7 7.300-3.100 8-8z', plate: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', grid: 'M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14',
  side: 'M4 5h16v14H4zM9.5 5v14',
  cart: 'M3 5h2.500l2 10.500h10L20 8H6.500M9.500 19.500h.01M16 19.500h.01', share: 'M12 15V4M8 7.500L12 3.500l4 4M5 12.500V20h14v-7.500', book: 'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500V19.500', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400', moon: 'M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z', trash: 'M5 7h14M9.500 7V4.500h5V7M7 7l1 13h8l1-13',
};
function icon(name) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'i');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', ICONS[name]);
  s.append(p);
  return s;
}
const btn = (cls, label, onclick, ico, extra) => h('button', { type: 'button', class: 'btn ' + cls, onclick, ...extra }, ico && icon(ico), h('span', { text: label }));
const iconBtn = (name, label, onclick, extra) => h('button', { type: 'button', class: 'icon-btn', 'aria-label': label, title: label, onclick, ...extra }, icon(name));
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 720px)');
const drawerMode = matchMedia('(max-width: 1040px)');
const kcal = n => Math.round(n).toLocaleString(LANG_LOCALE[lang]);
const signed = n => (Math.round(n) > 0 ? '+' : Math.round(n) < 0 ? '−' : '±') + Math.abs(Math.round(n)).toLocaleString(LANG_LOCALE[lang]);
const CAT_EMOJI = { Fruits: '🍎', Vegetables: '🥕', Grains: '🌾', Protein: '🥚', Dairy: '🥛', Meals: '🍲', Snacks: '🥜', Drinks: '🫖', Condiments: '🧂', Custom: '🍽️' };

/* ---------- state ---------- */
let now = new Date();
const TODAY = { monday: mondayOf(now), day: dayNameOf(now) };
const slotNow = () => (now.getHours() < 11 ? 'Morning' : now.getHours() < 16 ? 'Afternoon' : 'Night');
/* The page may stay open past midnight. follow: also show the new day, if the old "today" was on screen. */
function checkDate(follow) {
  if (iso(new Date()) === iso(now)) return false;
  const was = isToday();
  now = new Date();
  Object.assign(TODAY, { monday: mondayOf(now), day: dayNameOf(now) });
  if (follow && was) Object.assign(ui, { monday: TODAY.monday, day: TODAY.day, slot: slotNow(), open: null, win: null, tip: 0 });
  return true;
}
const ui = {
  view: 'plan', monday: TODAY.monday, day: TODAY.day,
  slot: slotNow(), // where foods are added
  open: null,      // the food being edited on ui.day: "slot|id"
  win: null,       // the food being edited in the week, in a small window: {from: 'k' card | 'w' table, day, slot, id}
  table: readStore('food_table_open', false) === true, // the week as a table, folded away until asked for
  shop: '',        // the shop chosen in the "Shop products" group
  group: 'often',  // the open food group in the side menu
  meal: 'All',     // food group filter
  tip: 0,          // the first suggestion shown
  flash: new Set(),// rows to highlight once: "day|slot|id"
  chat: [], asking: null, results: [], pick: -1, showChat: false,
  kept: [].concat(readStore('food_kept_v1', [])), // weeks whose "saved in this browser" question was answered
  mini: readStore('food_side_mini', false) === true, // the side menu folded to icons (computer only)
  shared: weekFromHash(location.hash),
};
const isToday = () => ui.monday === TODAY.monday && ui.day === TODAY.day;
const dayTitle = (day, monday) => t(day) + (monday === ui.monday ? '' : ', ' + dateText(dateOf(monday, day), { day: 'numeric', month: 'short' }));
const target = () => t(ui.day) + ', ' + t(ui.slot).toLowerCase();

let eaten = readStore('food_eaten_v1', {});
if (!eaten || typeof eaten !== 'object') eaten = {};
for (const d of Object.keys(eaten)) if (d < addDays(iso(now), -21)) delete eaten[d];
const isEaten = slot => isToday() && !!(eaten[iso(now)] || {})[slot];

/* ---------- changing the plan ---------- */
const rowKey = (day, slot, id) => day + '|' + slot + '|' + id;
function addFood(id, day, slot, at) {
  ui.view = 'plan'; // so the added food can be seen
  change(() => { const list = ownDays(ui.monday)[day][slot]; list.splice(at === undefined ? list.length : at, 0, id); });
  ui.flash.add(rowKey(day, slot, id));
  toast(t('msgAdded', { x: itemLabel(id, 1), y: t(day) + ', ' + t(slot).toLowerCase() }), true);
  render();
}
function editSlot(day, slot, fn, message) {
  const done = change(() => { const days = ownDays(ui.monday); days[day][slot] = fn(days[day][slot]); });
  if (message) toast(message, done);
  render();
}
function moveFood(from, day, slot, at) {
  if (from.day === day && from.slot === slot) return;
  change(() => {
    const days = ownDays(ui.monday), src = days[from.day][from.slot];
    const moved = src.filter(id => id === from.id);
    days[from.day][from.slot] = src.filter(id => id !== from.id);
    days[day][slot].splice(at, 0, ...moved);
  });
  ui.flash.add(rowKey(day, slot, from.id));
  toast(t('msgMoved', { x: itemLabel(from.id, 1), y: t(day) + ', ' + t(slot).toLowerCase() }), true);
  render();
}
function applyList(monday, list, marks) {
  if (marks) for (const m of marks) m.effect = effectOf(weekDays(monday), m.c);
  const { done, entry } = applyChanges(monday, list);
  for (const c of done) ui.flash.add(rowKey(c.day, c.slot, c.to || c.id));
  if (marks) for (const m of marks) if (done.includes(m.c)) m.at = entry;
  toast(t('msgApplied', { n: done.length }), entry);
  render();
}
function undoLast() {
  const entry = undo();
  if (!entry) return;
  for (const m of ui.chat) for (const x of m.changes || []) if (x.at === entry) x.at = null; // can be applied again
  ui.open = null;
  toast(t('msgUndone'));
  render();
}
/* A change made from a menu: say what happened, with Undo only when something did change. */
function changeAndSay(fn, message) { const done = change(fn); ui.open = null; toast(message, done); render(); }

/* canUndo: true or an undo entry for the last change to the plan, or a function that takes back something else. */
function toast(message, canUndo) {
  const box = $('toasts');
  box.replaceChildren();
  const el = h('div', { class: 'toast' }, h('span', { text: message }), canUndo && h('button', { type: 'button', class: 'link', text: t('undo'), onclick: typeof canUndo === 'function' ? canUndo : undoLast }));
  box.append(el);
  const go = () => { if (el.contains(document.activeElement) || el.matches(':hover')) setTimeout(go, 1500); else el.remove(); };
  setTimeout(go, canUndo ? 7000 : 3500);
  if (!storageWorks) { storageWorks = true; setTimeout(() => toast(t('noSave')), 3600); }
}

/* ---------- the plate: a small ring, how much of the day each meal is ---------- */
const plateMemory = new Map(); // last arcs drawn, so a change moves instead of jumping
function plate(days, day, key, eatenOnly) {
  const T = planTargets(), parts = SLOTS.map(s => totals(days[day][s]).cal), sum = parts.reduce((a, b) => a + b, 0);
  const full = Math.max(T ? T.cal : sum, sum) || 1;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('class', 'plate'); svg.setAttribute('aria-hidden', 'true');
  const ring = (cls, dash, off) => {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', 50); c.setAttribute('cy', 50); c.setAttribute('r', 41); c.setAttribute('pathLength', 100); c.setAttribute('class', cls);
    if (dash !== undefined) { c.style.strokeDasharray = dash + ' 200'; c.style.strokeDashoffset = -off; }
    svg.append(c);
    return c;
  };
  ring('rim');
  const old = plateMemory.get(key), next = [];
  let at = 0;
  parts.forEach((v, i) => {
    const len = v / full * 100, dash = Math.max(0, len - 2);
    next.push([dash, at]);
    const c = ring('arc ' + SLOTS[i] + (eatenOnly && !isEaten(SLOTS[i]) ? ' planned' : ''), dash, at);
    if (old && (old[i][0] !== dash || old[i][1] !== at) && c.animate && !calm()) c.animate([{ strokeDasharray: old[i][0] + ' 200', strokeDashoffset: -old[i][1] }, { strokeDasharray: dash + ' 200', strokeDashoffset: -at }], { duration: 450, easing: 'cubic-bezier(.3,.8,.3,1)' });
    at += len;
  });
  if (T && sum > T.cal) { // over the target: a mark where the target is
    const m = document.createElementNS(NS, 'path'), a = T.cal / full * 2 * Math.PI;
    m.setAttribute('d', [28, 50].map((q, i) => (i ? 'L' : 'M') + (50 + q * Math.cos(a)) + ' ' + (50 + q * Math.sin(a))).join('')); m.setAttribute('class', 'mark');
    svg.append(m);
  }
  plateMemory.set(key, next);
  return svg;
}
/* The one-line overview under a day: ring, calories, protein. */
function mini(days, day, key) {
  const s = totals(dayIds(days[day]));
  return h('span', { class: 'mini' }, plate(days, day, key), h('b', { class: 'n', text: kcal(s.cal) }), h('small', { class: 'n', text: Math.round(s.p) + ' ' + t('g') + ' ' + t('prot') }));
}

/* ---------- drag and drop (extra; everything also works with clicks) ---------- */
let drag = null, dragFrom = null; // dragFrom: where it started, null once it really moved
function endDrag() { drag = dragFrom = null; document.body.classList.remove('dragging'); document.querySelectorAll('.drop, .drop-before').forEach(x => x.classList.remove('drop', 'drop-before')); }
function draggable(el, what) {
  el.draggable = true;
  el.addEventListener('dragstart', e => { drag = what; dragFrom = [e.clientX, e.clientY]; e.dataTransfer.setData('text/plain', what.id); e.dataTransfer.effectAllowed = 'copyMove'; e.stopPropagation(); });
  // a click with a slightly moving mouse starts a drag, and the browser sends no click then
  el.addEventListener('dragend', () => { const click = drag && dragFrom; endDrag(); if (click) el.click(); });
  return el;
}
/* Only a real move shows the places to drop and hides what is in front of them. */
document.addEventListener('dragover', e => { if (drag && dragFrom && Math.hypot(e.clientX - dragFrom[0], e.clientY - dragFrom[1]) > 16) { dragFrom = null; document.body.classList.add('dragging'); } }, true);
document.addEventListener('pointerdown', endDrag, true); // nothing stays hidden if a drag ended without telling

function dropZone(el, day, slot, last) { // last: always drop at the end of the meal
  const spot = y => {
    if (last) return [Infinity, null];
    let at = 0;
    for (const r of el.querySelectorAll('[data-qty]')) { const b = r.getBoundingClientRect(); if (y < b.top + b.height / 2) return [at, r]; at += Number(r.dataset.qty); }
    return [at, null];
  };
  const clear = () => { el.classList.remove('drop'); el.querySelectorAll('.drop-before').forEach(x => x.classList.remove('drop-before')); };
  el.addEventListener('dragover', e => { if (!drag || dragFrom) return; e.preventDefault(); clear(); el.classList.add('drop'); const r = spot(e.clientY)[1]; if (r) r.classList.add('drop-before'); });
  el.addEventListener('dragleave', e => { if (!el.contains(e.relatedTarget)) clear(); });
  el.addEventListener('drop', e => {
    if (!drag || dragFrom) return;
    e.preventDefault();
    const at = spot(e.clientY)[0], d = drag;
    endDrag(); // the dragged element may be gone after the redraw, and dragend with it
    closeAsk(); // a food dropped from the search: show where it went
    if (d.day) moveFood(d, day, slot, at); else addFood(d.id, day, slot, at);
  });
  return el;
}

/* ---------- side menu ---------- */
function renderSide() {
  const mini = ui.mini && !drawerMode.matches;
  document.documentElement.classList.toggle('side-mini', mini);
  const nav = (key, ico, active, onclick) => h('li', {}, h('button', { type: 'button', class: 'nav', 'data-k': 'nav-' + key, 'aria-current': active ? 'page' : null, title: mini ? t(key) : null, 'aria-label': mini ? t(key) : null, onclick: () => { closeDrawer(); onclick(); } }, icon(ico), h('span', { text: t(key) })));
  const fitsMeal = f => ui.meal === 'All' || (MEAL_TAGS[f.id] || []).includes(ui.meal);
  const cats = [...new Set(['Fruits', 'Vegetables', 'Grains', 'Protein', 'Dairy', 'Meals', 'Snacks', 'Drinks', 'Condiments', ...allFoods.map(f => f.cat)])];
  const groups = cats.map(cat => ({ cat, emoji: CAT_EMOJI[cat] || CAT_EMOJI.Custom, ids: allFoods.filter(f => f.cat === cat && fitsMeal(f)).sort((a, b) => foodName(a).localeCompare(foodName(b), lang)).map(f => f.id) })).filter(g => g.ids.length);
  if (ui.meal === 'All') groups.push({ cat: 'combos', emoji: '🧩', ids: COMBOS.filter(c => !c.meals).map(c => 'combo:' + c.id) });
  const dishes = COMBOS.filter(c => c.meals && (ui.meal === 'All' || c.meals.includes(ui.meal))).map(c => 'combo:' + c.id);
  if (dishes.length) groups.unshift({ cat: 'dishes', emoji: '🍲', ids: dishes });
  const often = usualFoods(weekDays(ui.monday)).filter(id => ui.meal === 'All' || (foodIndex.has(baseId(id)) && fitsMeal({ id: baseId(id) }))).slice(0, 8);
  if (often.length) groups.unshift({ cat: 'often', emoji: '⭐', ids: often });
  if (storeFoods.length && ui.meal === 'All') groups.push({ cat: 'shopFoods', emoji: '🛒', count: storeFoods.length, ids: ui.group === 'shopFoods' ? storeFoods.filter(f => !ui.shop || f.stores.includes(ui.shop)).slice(0, 40).map(f => f.id) : [] });
  const side = $('side'), keep = side.querySelector('.foods') ? side.querySelector('.foods').scrollTop : 0;
  side.replaceChildren(
    h('div', { class: 'brand' }, h('a', { href: './', class: 'logo' }, h('img', { src: 'icon.svg', alt: '', width: 28, height: 28 }), h('span', {}, h('b', { text: 'food' }), '.alkor.dev')), iconBtn('side', t(mini ? 'sideOpen' : 'sideFold'), () => foldSide(!mini), { class: 'icon-btn side-fold', 'data-k': 'side-fold', 'aria-expanded': String(!mini) }), iconBtn('x', t('close'), closeDrawer, { class: 'icon-btn drawer-close' })),
    h('p', { class: 'about', text: t('about') }),
    h('nav', { 'aria-label': t('menu') }, h('ul', {},
      nav('navPlan', 'plate', ui.view === 'plan', () => { ui.view = 'plan'; render(); }),
      nav('navMonth', 'grid', ui.view === 'month', () => { ui.view = 'month'; render(); }),
      nav('shopping', 'cart', false, shoppingDialog),
      nav('exportNav', 'share', false, exportDialog),
      mini && nav('foods', 'plus', false, () => foldSide(false)))),
    h('section', { class: 'foods', 'aria-label': t('foods') },
      h('div', { class: 'foods-head' }, h('h2', { text: t('foods') }),
        h('select', { 'aria-label': t('fitsMeal'), 'data-k': 'meal', onchange: e => { ui.meal = e.target.value; render(); } }, ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'].map(m => h('option', { value: m, selected: ui.meal === m, text: m === 'All' ? t('anyMeal') : t(m) })))),
      h('p', { class: 'adds', text: drawerMode.matches ? t('addsTo') + ' ' + target() : t('dragHint', { x: target() }) }),
      groups.map(g => h('div', { class: 'group' },
        h('button', { type: 'button', class: 'group-btn', 'data-k': 'g-' + g.cat, 'aria-expanded': String(ui.group === g.cat), onclick: () => { ui.group = ui.group === g.cat ? null : g.cat; render(); } }, h('span', { class: 'em', text: g.emoji }), h('span', { class: 'grow', text: t(g.cat === 'often' ? 'usuals' : g.cat) }), h('small', { text: g.count ? kcal(g.count) : g.ids.length }), icon('down')),
        ui.group === g.cat && g.count && shopPicker(),
        ui.group === g.cat && h('ul', { class: 'food-list' }, g.ids.map(foodRow)))),
      h('button', { type: 'button', class: 'group-btn quiet', 'data-k': 'newfood', onclick: foodDialog }, h('span', { class: 'em' }, icon('plus')), h('span', { class: 'grow', text: t('newFood') }))),
    h('div', { class: 'side-end' },
      h('a', { class: 'nav', href: 'guide/', title: mini ? t('guide') : null, 'aria-label': mini ? t('guide') : null }, icon('book'), h('span', { text: t('guide') })),
      h('div', { class: 'side-set' },
        h('select', { 'aria-label': t('language'), 'data-k': 'lang', onchange: e => setLang(e.target.value) }, LANGS.map(l => h('option', { value: l, selected: l === lang, text: LANG_NAMES[l] }))),
        iconBtn(document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon', t(document.documentElement.dataset.theme === 'dark' ? 'toLight' : 'toDark'), flipTheme, { 'data-k': 'theme' }))));
  side.querySelector('.foods').scrollTop = keep;
}
function shopPicker() {
  const n = new Map();
  for (const f of storeFoods) for (const s of f.stores) n.set(s, (n.get(s) || 0) + 1);
  return h('div', { class: 'shop-pick' }, h('select', { 'aria-label': t('shop'), 'data-k': 'shop', onchange: e => { ui.shop = e.target.value; render(); } },
    h('option', { value: '', text: t('anyShop') }), [...n].filter(x => x[1] >= 10).sort((a, b) => b[1] - a[1]).map(([s, c]) => h('option', { value: s, selected: s === ui.shop, text: s + ' (' + c + ')' }))), h('p', { class: 'fine', text: t('shopHint') }));
}
function foodRow(id) {
  const i = itemOf(id), own = foodIndex.get(id) && foodIndex.get(id).own;
  return h('li', {},
    draggable(h('button', { type: 'button', class: 'food', 'data-k': 'f-' + id, title: i.name, onclick: () => addFood(id, ui.day, ui.slot) }, h('span', { class: 'em', text: i.emoji }), h('span', { class: 'grow' }, i.short, (i.brand || i.detail) && h('small', { text: ' ' + [i.brand, i.detail].filter(Boolean).join(', ') })), h('small', { class: 'n', text: kcal(i.cal) }), icon('plus')), { id }),
    own && iconBtn('trash', t('delFood', { x: i.name }), () => { const put = list => { customFoods = list; saveCustomFoods(); render(); }, before = customFoods; put(before.filter(f => f.id !== id)); toast(t('msgRemoved', { x: i.name }), () => { put(before); toast(t('msgUndone')); }); }));
}
function foldSide(on) { ui.mini = on; writeStore('food_side_mini', on); render(); }
function openDrawer() { $('side').classList.add('open'); $('shade').hidden = false; $('page').inert = true; $('menuBtn').setAttribute('aria-expanded', 'true'); $('side').querySelector('.drawer-close').focus(); }
function closeDrawer() {
  if (!$('side').classList.contains('open')) return;
  $('side').classList.remove('open'); $('shade').hidden = true; $('page').inert = false; $('menuBtn').setAttribute('aria-expanded', 'false'); $('menuBtn').focus();
}
function setLang(l) { lang = l; try { localStorage.setItem('ifc_lang_v1', l); } catch (e) { /* not saved */ } render(); }
function flipTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('food_theme', next); } catch (e) { /* not saved */ }
  render();
}

/* ---------- the day ---------- */
function renderDay(days) {
  const d = days[ui.day], all = dayIds(d), sum = totals(all), T = planTargets(), today = isToday();
  const doneCal = SLOTS.filter(isEaten).reduce((a, s) => a + totals(d[s]).cal, 0), anyDone = SLOTS.some(isEaten);
  const fiber = knownSum(all, 'fiber');
  const bar = (key, v, goal) => h('div', { class: 'macro' }, h('span', { text: t(key) }), h('b', { text: Math.round(v) + (goal ? ' / ' + goal : '') + ' ' + t('g') }), goal && h('i', { vars: { '--v': Math.min(100, v / goal * 100) + '%' } }));
  return h('section', { class: 'day', 'aria-labelledby': 'dayTitle' },
    phone.matches && h('div', { class: 'day-strip' }, DAYS.map(day => h('button', { type: 'button', 'data-k': 's-' + day, 'aria-pressed': String(day === ui.day), 'aria-label': t(day), class: isNow(day) ? 'now' : null, onclick: () => pickDay(day) }, h('small', { text: weekday(day) }), h('b', { text: fromIso(dateOf(ui.monday, day)).getDate() })))),
    h('div', { class: 'day-head' },
      h('h1', { id: 'dayTitle', text: t(ui.day) }), h('p', { class: 'date', text: (today ? t('today') + ', ' : '') + dateText(dateOf(ui.monday, ui.day)) }),
      h('span', { class: 'grow' }),
      !today && todayBtn(),
      iconBtn('dots', t('dayMenu', { x: t(ui.day) }), e => openMenu(e.currentTarget, [
        [t('copyTo'), () => copyDialog('day')],
        [t('useExample'), () => changeAndSay(() => { ownDays(ui.monday)[ui.day] = publishedDays(ui.monday)[ui.day]; }, t('msgExample'))],
        [t('clearIt'), () => changeAndSay(() => { ownDays(ui.monday)[ui.day] = emptyDay(); }, t('msgCleared', { x: t(ui.day) }))],
      ]), { 'data-k': 'daymenu' })),
    h('div', { class: 'table' },
      SLOTS.map(slot => renderMeal(d, slot, today)),
      h('div', { class: 'sum' }, plate(days, ui.day, 'day', anyDone),
        h('p', { class: 'sum-kcal' }, h('b', { text: kcal(anyDone ? doneCal : sum.cal) }), h('span', { text: anyDone ? t('eatenOf', { n: kcal(sum.cal) }) : T ? t('ofKcal', { n: kcal(T.cal) }) : t('kcal') })),
        bar('protein', sum.p, T && T.p), bar('carbs', sum.c, T && T.c), bar('fat', sum.f, T && T.f), fiber.known > 0 && h('p', { class: 'fine', text: t('fiberMin', { n: Math.round(fiber.sum) }) }))));
}
function renderMeal(d, slot, today) {
  const list = d[slot], done = isEaten(slot);
  return dropZone(h('section', { class: 'meal ' + slot + (ui.slot === slot ? ' target' : '') + (done ? ' done' : ''), 'aria-label': t(slot) },
    h('header', {}, h('h2', { text: t(slot) }), h('span', { class: 'n', text: kcal(totals(list).cal) + ' ' + t('kcal') }),
      today && list.length > 0 && h('button', { type: 'button', class: 'tick', 'data-k': 'eat-' + slot, 'aria-pressed': String(done), 'aria-label': t('eaten') + ': ' + t(slot), title: t('eaten'), onclick: () => { const k = iso(now); eaten[k] = { ...eaten[k], [slot]: !done }; writeStore('food_eaten_v1', eaten); render(); } }, h('i', {}, icon('check')), h('span', { text: t('eaten') }))),
    h('ul', { class: 'items' }, grouped(list).map(g => renderItem(slot, g))),
    !list.length && h('p', { class: 'fine', text: t('nothing') }),
    h('div', { class: 'meal-end' },
      btn('quiet', t('addFood'), () => { ui.slot = slot; render(); openAsk(true); }, 'plus', { 'data-k': 'add-' + slot }),
      list.length > 0 && iconBtn('dots', t('dayMenu', { x: t(slot) }), e => openMenu(e.currentTarget, [
        [t('copyTo'), () => copyDialog('meal', slot)],
        [t('clearIt'), () => editSlot(ui.day, slot, () => [], t('msgCleared', { x: t(slot) }))],
      ]), { 'data-k': 'mealmenu-' + slot }))), ui.day, slot);
}
function renderItem(slot, { id, qty }) {
  const i = itemOf(id), key = slot + '|' + id, open = ui.open === key;
  const flash = ui.flash.has(rowKey(ui.day, slot, id));
  const li = h('li', { class: 'item' + (open ? ' open' : '') + (flash ? ' flash' : ''), 'data-qty': qty },
    draggable(h('button', { type: 'button', class: 'item-btn', 'data-k': 'i-' + key, 'aria-expanded': String(open), title: i ? i.name : null, onclick: () => { ui.open = open ? null : key; ui.win = null; ui.slot = slot; render(); } },
      h('span', { class: 'em', text: i ? i.emoji : '⚠️' }), h('span', { class: 'grow' }, i ? i.short : t('removed'), i && i.detail && h('small', { text: ' ' + i.detail })), qty > 1 && h('b', { text: '×' + qty }), h('small', { class: 'n', text: i ? kcal(i.cal * qty) : '' })), { id, day: ui.day, slot }));
  if (open) li.append(renderEditor(ui.day, slot, id, qty, next => { ui.open = next && slot + '|' + next; }));
  return li;
}
/* Portion, amount, remove and swaps for one planned food. keep(id) says which food stays open, null closes it. */
function renderEditor(day, slot, id, qty, keep) {
  const i = itemOf(id), f = foodIndex.get(id), name = i ? i.short : t('removed'), swaps = swapsFor(id, slot, 4);
  const put = next => { keep(next); ui.flash.add(rowKey(day, slot, next)); };
  return h('div', { class: 'edit' },
    i && f && f.portions && h('label', {}, h('span', { text: t('portion') }), h('select', { 'data-k': 'portion', onchange: e => { const next = e.target.value; put(next); editSlot(day, slot, l => l.map(x => (x === id ? next : x))); } },
      f.portions.map(p => { const pid = p === defaultPortion(f) ? baseId(id) : baseId(id) + '@' + p.k; return h('option', { value: pid, selected: pid === id, text: portionLabel(p) }); }))),
    h('div', { class: 'stepper', role: 'group', 'aria-label': t('amount') },
      iconBtn('minus', t('less'), () => { if (qty === 1) keep(null); editSlot(day, slot, l => { const at = l.lastIndexOf(id); return l.filter((x, n) => n !== at); }, qty === 1 && t('msgRemoved', { x: name })); }, { 'data-k': 'less' }), h('b', { text: qty }), iconBtn('plus', t('more'), () => editSlot(day, slot, l => { const at = l.lastIndexOf(id); return [...l.slice(0, at + 1), id, ...l.slice(at + 1)]; }), { 'data-k': 'more', disabled: qty >= 20 })),
    btn('quiet small', t('remove'), () => { keep(null); editSlot(day, slot, l => l.filter(x => x !== id), t('msgRemoved', { x: name })); }, null, { 'data-k': 'remove' }),
    i && i.combo && btn('quiet small', t('splitDish'), () => { keep(null); const parts = singles([id]); parts.forEach(x => ui.flash.add(rowKey(day, slot, x))); editSlot(day, slot, l => l.flatMap(x => (x === id ? parts : [x])), t('msgSplit', { x: name })); }, null, { 'data-k': 'split' }),
    swaps.length > 0 && h('div', { class: 'swaps' }, h('p', { class: 'fine', text: t('swapFor') }), swaps.map(s => {
      const to = itemOf(s.id);
      return h('button', { type: 'button', class: 'food', onclick: () => { put(s.id); editSlot(day, slot, l => l.map(x => (x === id ? s.id : x)), t('msgSwapped', { x: to.short })); } }, h('span', { class: 'em', text: to.emoji }), h('span', { class: 'grow' }, to.short, to.detail && h('small', { text: ' ' + to.detail })), h('small', { class: 'n', text: signed(s.cal) + ' ' + t('kcal') + ', ' + signed(s.p) + ' ' + t('g') }));
    })));
}

/* ---------- suggestions ---------- */
function changeText(c) {
  const a = itemOf(c.id), b = c.to && itemOf(c.to), full = i => i.short + (i.detail && !i.combo ? ' (' + i.detail + ')' : '');
  if (c.op === 'swap' && baseId(c.id) === baseId(c.to)) return t('chPortion', { a: a.short, x: a.detail, y: b.detail });
  const n = c.qty > 1 ? ' ×' + c.qty : '';
  return c.op === 'swap' ? t('chSwap', { a: a.short, b: full(b) + n }) : t(c.op === 'add' ? 'chAdd' : 'chRemove', { a: full(a) + n });
}
const effectText = e => (e ? signed(e.cal) + ' ' + t('kcal') + (Math.round(e.p) ? ', ' + signed(e.p) + ' ' + t('g') + ' ' + t('prot') : '') : '');
/* A suggestion beside the day takes two lines: the new food, then what it changes. The whole sentence is in the tooltip. */
function tipRow(c, action) {
  const brief = (name, max) => { const all = shorterNames(name); return all.find(n => n.length <= max) || all.at(-1); }; // "Greek yogurt with banana"
  const swap = c.op === 'swap' && baseId(c.id) !== baseId(c.to), i = itemOf(c.to || c.id), kcals = signed(c.effect.cal) + ' ' + t('kcal');
  return h('li', { class: 'change', title: changeText(c) + ', ' + effectText(c.effect) }, h('span', { class: 'em', text: i.emoji }),
    h('div', { class: 'grow' }, h('b', { text: swap ? brief(i.short, 24) + (c.qty > 1 ? ' ×' + c.qty : '') : changeText(c) }), h('small', {}, h('i', { class: 'dot ' + c.slot }), swap ? kcals + ', ' + t('insteadOf', { x: brief(itemOf(c.id).short, 14) }) : t(c.slot).toLowerCase() + ', ' + effectText(c.effect))), action);
}
function changeRow(c, monday, action) {
  const i = itemOf(c.to || c.id);
  return h('li', { class: 'change' }, h('span', { class: 'em', text: i.emoji }),
    h('div', { class: 'grow' }, h('b', { text: changeText(c) }), h('small', {}, h('i', { class: 'dot ' + c.slot }), [monday && t(c.day), t(c.slot).toLowerCase(), effectText(c.effect || effectOf(weekDays(monday || ui.monday), c))].filter(Boolean).join(', '))), action);
}
function renderTips(days) {
  const ids = dayIds(days[ui.day]), T = planTargets(), found = dayFindings(ids, T);
  const all = found.length ? suggestDay(days, ui.day, T, 9) : T && ids.length ? dishIdeas(days, ui.day, T, 9) : [];
  const at = ui.tip < all.length ? ui.tip : 0, list = all.slice(at, at + 3); // fitTips() hides the ones that would be lower than the day
  const say = !ids.length ? t('emptyDay') : !T ? t('noTargets') : !found.length ? t(all.length ? 'onTargetTry' : 'onTarget') : found.map(([k, n]) => t(k, { n: k === 'plantsLow' ? n : kcal(n) })).join(', ');
  return h('section', { class: 'tips', 'aria-labelledby': 'tipsTitle' },
    h('h2', { id: 'tipsTitle', text: t('sugTitle', { day: t(ui.day) }) }), h('p', { class: 'fine', text: say[0].toUpperCase() + say.slice(1) + (/[.!?:]$/.test(say) ? '' : '.') }),
    list.length > 0 && h('ul', { class: 'changes' }, list.map((c, n) => tipRow({ ...c, effect: effectOf(days, c) }, btn('small', t('apply'), () => applyList(ui.monday, [c]), null, { 'data-k': 'tip-' + n, 'aria-label': t('apply') + ': ' + changeText(c) })))),
    ids.length > 0 && h('div', { class: 'tips-end' }, btn('small', t('askDay'), () => ask(t('aiAskDay', { day: t(ui.day) })), 'spark', { 'data-k': 'ask-day' }),
      all.length > 1 && btn('quiet small', t('another'), () => { ui.tip = at + shownTips().length; render(); }, null, { 'data-k': 'tips-more', 'data-all': all.length })));
}
const shownTips = () => [...document.querySelectorAll('.tips .change:not([hidden])')];
/* Beside the day the suggestions are never taller than it, so the week comes right under both. At least one stays,
   unless "Keep this version?" needs the room: then they are back after the answer. */
function fitTips() {
  const day = document.querySelector('.top > .day'), aside = document.querySelector('.top > .aside'), more = document.querySelector('[data-k="tips-more"]');
  if (!aside) return;
  const least = asksToKeep() ? 0 : 1;
  for (const x of aside.querySelectorAll('.change')) x.hidden = false;
  if (more) more.hidden = false;
  if (aside.offsetLeft > day.offsetLeft) for (let x = shownTips(); x.length > least && aside.offsetHeight > day.offsetHeight; x = shownTips()) x.pop().hidden = true;
  aside.querySelector('.tips > .fine').hidden = !shownTips().length && aside.querySelectorAll('.change').length > 0; // "For a change:" with nothing under it
  if (more) more.hidden = !shownTips().length || shownTips().length >= +more.dataset.all;
}
/* Shown only for a week the visitor changed. Changes are saved as they are made; this says so and offers the way back. */
const asksToKeep = () => !ui.shared && isOwn(ui.monday) && !ui.kept.includes(ui.monday);
function renderSaved() {
  if (ui.shared || !isOwn(ui.monday)) return null;
  const back = () => changeAndSay(() => { delete weeks[ui.monday]; }, t('msgExample'));
  if (!asksToKeep()) return h('div', { class: 'saved' }, h('p', { class: 'fine' }, icon('check'), t('savedHere')), btn('quiet small', t('useExample'), back, null, { 'data-k': 'saved-back' }));
  return h('section', { class: 'saved ask-keep', 'aria-labelledby': 'savedTitle' }, h('h2', { id: 'savedTitle', text: t('keepTitle') }), h('p', { class: 'fine', text: t('keepText') }),
    h('div', { class: 'tips-end' }, btn('main small', t('keepIt'), () => { ui.kept = [...ui.kept.filter(m => isOwn(m)), ui.monday]; writeStore('food_kept_v1', ui.kept); render(); }, null, { 'data-k': 'keep' }), btn('quiet small', t('useExample'), back, null, { 'data-k': 'saved-back' })));
}

/* ---------- the week ---------- */
function pickDay(day, slot) { ui.view = 'plan'; ui.day = day; if (slot) ui.slot = slot; ui.open = ui.win = null; ui.tip = 0; render(); }
/* From the week to the day at the top, to change it there. */
function pickDayUp(day) { pickDay(day); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); }
function goWeek(n) { ui.monday = addDays(ui.monday, 7 * n); ui.open = ui.win = null; ui.tip = 0; render(); }
const weekName = m => (m === TODAY.monday ? t('thisWeek') : m === addDays(TODAY.monday, 7) ? t('nextWeek') : null);
const isNow = day => ui.monday === TODAY.monday && day === TODAY.day;
const weekday = day => fromIso(dateOf(ui.monday, day)).toLocaleDateString(LANG_LOCALE[lang], { weekday: 'short' });
const todayBtn = () => btn('small', t('today'), () => { ui.monday = TODAY.monday; pickDay(TODAY.day); }, null, { 'data-k': 'today' });
const weekAvg = days => totals(DAYS.flatMap(d => dayIds(days[d]))).cal / 7;
function weekMenu(m) {
  return iconBtn('dots', t('dayMenu', { x: weekTitle(m) }), e => openMenu(e.currentTarget, [
    [t('copyTo'), () => copyDialog('week', null, m)],
    [t('useExample'), () => changeAndSay(() => { delete weeks[m]; }, t('msgExample'))],
    [t('clearIt'), () => changeAndSay(() => { weeks[m] = { basis: PLAN.updated || '', days: emptyDays() }; }, t('msgCleared', { x: weekTitle(m) }))],
  ]), { 'data-k': 'weekmenu-' + m });
}
/* A card has one line for a name: one that does not fit loses its last part until it does. The whole name is in the tooltip. */
function fitNames() {
  const text = document.createRange(), width = x => x.getBoundingClientRect().width; // scrollWidth is rounded and misses half a pixel
  for (const el of document.querySelectorAll('.name .cut')) for (const name of shorterNames(el.dataset.full)) { el.textContent = name; text.selectNodeContents(el); if (width(text) <= width(el) + .05) break; }
  // the pictures take one line too: the plus gives its place first, then the smallest foods (they come last) hide behind a "+2"
  for (const row of document.querySelectorAll('.pics')) {
    const all = [...row.children], add = all.pop(), more = all.pop(), wraps = () => [...row.children].some(x => x.offsetTop > row.firstElementChild.offsetTop);
    for (const x of row.children) x.hidden = false;
    more.hidden = true; row.classList.remove('tight', 'tighter');
    if (wraps()) add.hidden = true;
    for (let n = 1; wraps() && all.length > 1; n++) {
      all.pop().hidden = true; more.hidden = false;
      const b = more.firstElementChild, gone = [...row.children].filter(x => x.hidden && x !== add).map(x => x.firstElementChild.title);
      b.textContent = '+' + n; b.title = gone.join(', '); b.setAttribute('aria-label', '+' + n + ': ' + b.title);
    }
    const over = () => wraps() || row.scrollWidth > row.clientWidth + 1; // one dish with many foods: its pictures move closer
    if (over()) row.classList.add('tight');
    if (over()) row.classList.add('tighter');
  }
}
const fit = () => { fitNames(); fitTips(); };
addEventListener('resize', fit);
document.fonts.ready.then(fit);
/* A food in the week: drag it to another meal, or click it to change it. The table shows picture and name; a card shows them apart (`as`: 'pic' or 'name'). */
function weekFood(from, day, slot, g, as) {
  const i = itemOf(g.id), w = ui.win, on = !!w && w.from === from && w.day === day && w.slot === slot && w.id === g.id;
  const name = i ? i.short : t('removed');
  return h(as === 'name' ? 'div' : 'li', { 'data-qty': g.qty, class: ui.flash.has(rowKey(day, slot, g.id)) ? 'flash' : null },
    draggable(h('button', { type: 'button', class: 'chipfood' + (on ? ' on' : ''), 'data-k': from + '-' + rowKey(day, slot, g.id) + (as === 'name' ? '|name' : ''), tabindex: as === 'name' ? '-1' : null, 'aria-expanded': String(on), 'aria-label': as === 'pic' ? itemLabel(g.id, g.qty) : null, title: i ? itemLabel(g.id, g.qty) : null,
      onclick: () => { ui.open = null; ui.win = on ? null : { from, day, slot, id: g.id }; render(); if (!on) { const x = document.querySelector('.pop select, .pop button'); if (x) x.focus({ preventScroll: true }); } } },
      as !== 'name' && h('span', { class: 'em', text: !i ? '⚠️' : as === 'pic' && i.pics || i.emoji }), as !== 'pic' && h('span', { class: !as && i && i.combo ? 'dish' : 'cut', 'data-full': as && name, text: name }), g.qty > 1 && h('b', { text: '×' + g.qty })), { id: g.id, day, slot }));
}
const weekAdd = (from, day, slot) => h('button', { type: 'button', class: 'cell-add', 'data-k': from + '+' + day + slot, 'aria-label': t('addFood') + ': ' + t(day) + ', ' + t(slot).toLowerCase(), title: t('addFood'), onclick: () => { pickDay(day, slot); openAsk(true); } }, icon('plus'));
/* The other days as cards. Each meal is the name of its main dish and, under it, one row of pictures: the main dish, then the rest by calories. */
function dayCard(days, day) {
  const meal = slot => {
    const all = grouped(days[day][slot]), cal = g => (itemOf(g.id) || { cal: 0 }).cal * g.qty;
    const foods = all.sort((a, b) => b.id.startsWith('combo:') - a.id.startsWith('combo:') || cal(b) - cal(a)), main = foods[0];
    const more = h('button', { type: 'button', class: 'cell-add more', 'data-k': 'k~' + day + slot, onclick: () => pickDayUp(day) });
    const pics = h('ul', { class: 'pics' }, foods.map(g => weekFood('k', day, slot, g, 'pic')), h('li', { hidden: '' }, more), h('li', {}, weekAdd('k', day, slot)));
    const name = h('div', { class: 'name' }, h('i', { class: 'dot ' + slot, title: t(slot) }), main && weekFood('k', day, slot, main, 'name'));
    return dropZone(h('div', { class: 'card-meal ' + slot, role: 'group', 'aria-label': t(slot) }, name, pics), day, slot, true);
  };
  return h('li', { class: 'day-card' + (isNow(day) ? ' now' : '') },
    h('button', { type: 'button', class: 'card-head', 'data-k': 'd-' + day, title: t('openDay', { x: t(day) }), onclick: () => pickDayUp(day) }, h('b', { text: t(day) }), h('small', { text: fromIso(dateOf(ui.monday, day)).getDate() }), icon('up')),
    SLOTS.map(meal), h('div', { class: 'card-sum' }, mini(days, day, 'k-' + day)));
}
/* The whole week as a table, for those who want everything at once. */
function weekTable(days) {
  const cell = (day, slot) => dropZone(h('div', { class: 'cell ' + slot + (day === ui.day && slot === ui.slot ? ' target' : '') }, h('ul', {}, grouped(days[day][slot]).map(g => weekFood('w', day, slot, g))), weekAdd('w', day, slot)), day, slot);
  return h('div', { class: 'week-scroll', id: 'weekTable' }, h('table', {},
    h('thead', {}, h('tr', {}, h('td', {}), DAYS.map(day => h('th', { scope: 'col', class: (day === ui.day ? 'sel' : '') + (isNow(day) ? ' now' : '') }, h('button', { type: 'button', 'data-k': 't-' + day, 'aria-pressed': String(day === ui.day), title: t(day), onclick: () => pickDayUp(day) }, h('b', { text: weekday(day) }), h('small', { text: fromIso(dateOf(ui.monday, day)).getDate() })))))),
    h('tbody', {}, SLOTS.map(slot => h('tr', { class: slot }, h('th', { scope: 'row' }, h('i', { class: 'dot ' + slot }), t(slot)), DAYS.map(day => h('td', { class: day === ui.day ? 'sel' : null }, cell(day, slot)))))),
    h('tfoot', {}, h('tr', {}, h('th', { scope: 'row', text: t('overview') }), DAYS.map(day => h('td', { class: day === ui.day ? 'sel' : null }, mini(days, day, 'w-' + day)))))));
}
/* The week under the day: the other days as cards, then the table in a row that opens. The day on top leaves its place free. */
function renderWeek(days) {
  const name = weekName(ui.monday);
  return h('section', { class: 'week', 'aria-labelledby': 'weekTitle' },
    h('div', { class: 'week-head' },
      iconBtn('left', t('prevWeekBtn'), () => goWeek(-1), { 'data-k': 'prev' }), iconBtn('right', t('nextWeek'), () => goWeek(1), { 'data-k': 'next' }),
      h('div', { class: 'grow' }, h('h2', { id: 'weekTitle', class: 'big', text: (name ? name + ', ' : '') + weekTitle(ui.monday) }), h('p', { text: t('avgDay', { n: kcal(weekAvg(days)) }) + ', ' + t(isOwn(ui.monday) ? 'yours' : 'published').toLowerCase() })),
      planTargets() && btn('small', t('balance'), balanceWeek, null, { 'data-k': 'balance' }), weekMenu(ui.monday)),
    h('ul', { class: 'day-cards' }, DAYS.filter(day => day !== ui.day).map(day => dayCard(days, day))),
    !phone.matches && h('div', { class: 'fold' + (ui.table ? ' open' : '') },
      h('button', { type: 'button', class: 'fold-btn', 'data-k': 'fold', 'aria-expanded': String(ui.table), onclick: () => { ui.table = !ui.table; ui.win = null; writeStore('food_table_open', ui.table); render(); } }, icon('grid'), h('span', { class: 'grow', text: t('weekTable') }), icon('down')),
      ui.table && weekTable(days)));
}
/* The small window for the food that was clicked in the week. */
function renderPop(days) {
  const w = ui.win;
  if (!w || ui.view !== 'plan') return;
  const g = grouped(days[w.day][w.slot]).find(x => x.id === w.id);
  const from = [...document.querySelectorAll('.chipfood')].find(x => x.dataset.k === w.from + '-' + rowKey(w.day, w.slot, w.id));
  if (!g || !from) { ui.win = null; return; }
  const i = itemOf(w.id), week = document.querySelector('.week'), box = week.getBoundingClientRect(), a = from.getBoundingClientRect();
  const pop = h('div', { class: 'pop', role: 'dialog', 'aria-label': i ? i.name : t('removed') },
    h('header', {}, h('span', { class: 'em', text: i ? i.emoji : '⚠️' }), h('div', { class: 'grow' }, h('b', { text: i ? i.short : t('removed') }), h('small', { text: t(w.day) + ', ' + t(w.slot).toLowerCase() + (i ? ', ' + kcal(i.cal * g.qty) + ' ' + t('kcal') : '') })), iconBtn('x', t('close'), closePop)),
    renderEditor(w.day, w.slot, w.id, g.qty, next => { ui.win = next && { ...w, id: next }; }));
  week.append(pop);
  pop.style.top = a.bottom - box.top + 6 + 'px';
  pop.style.left = Math.max(0, Math.min(a.left - box.left, box.width - pop.offsetWidth)) + 'px';
  pop.scrollIntoView({ block: 'nearest' });
}
function closePop() {
  const w = ui.win, key = w && w.from + '-' + rowKey(w.day, w.slot, w.id);
  ui.win = null;
  render();
  const el = [...document.querySelectorAll('.chipfood')].find(x => x.dataset.k === key);
  if (el) el.focus({ preventScroll: true });
}
function balanceWeek() {
  const days = weekDays(ui.monday), list = suggestWeek(days, planTargets()), rep = mostRepeated(days);
  const text = (list.length ? t('balanceIntro', { n: list.length }) : t('balanceNone')) + (rep ? '\n' + t('repeatNote', { food: itemOf(rep.id).short, n: rep.n }) : '');
  ui.chat.push({ who: 'you', text: t('balance') }, { who: 'advisor', text, monday: ui.monday, changes: list.map(c => ({ c })), followups: rep ? [t('q4')] : [] });
  ui.showChat = true;
  openAsk();
}

/* ---------- four weeks ---------- */
function renderMonth() {
  return h('section', { class: 'month' }, h('h1', { text: t('navMonth') }), [0, 7, 14, 21].map(n => {
    const m = addDays(TODAY.monday, n), days = weekDays(m), name = weekName(m);
    return h('section', { class: 'month-week' },
      h('div', { class: 'week-head' }, h('div', { class: 'grow' }, h('h2', { text: (name ? name + ', ' : '') + weekTitle(m) }), h('p', { text: t('avgDay', { n: kcal(weekAvg(days)) }) })), h('span', { class: 'state', text: t(isOwn(m) ? 'yours' : 'published') }), weekMenu(m)),
      h('ul', { class: 'month-days' }, DAYS.map(day => h('li', {}, h('button', { type: 'button', class: m === TODAY.monday && day === TODAY.day ? 'now' : null, 'data-k': 'm-' + m + day, onclick: () => { ui.monday = m; pickDay(day); scrollTo(0, 0); } },
        h('b', { text: fromIso(dateOf(m, day)).toLocaleDateString(LANG_LOCALE[lang], { weekday: 'short', day: 'numeric' }) }),
        h('span', { class: 'month-emoji', 'aria-hidden': 'true', text: [...new Set(singles(dayIds(days[day])).map(id => (itemOf(id) || { emoji: '' }).emoji))].slice(0, 10).join('') }), mini(days, day, m + day))))));
  }));
}

/* ---------- one field: search foods, or ask ---------- */
function openAsk(fresh) {
  if (ui.shared || document.querySelector('dialog[open]')) return;
  closeDrawer();
  if (fresh) { ui.showChat = false; $('askInput').value = ''; ui.pick = -1; }
  $('askInput').focus();
  $('askPanel').hidden = false;
  renderAsk();
}
function closeAsk() { $('askPanel').hidden = true; $('askInput').setAttribute('aria-expanded', 'false'); $('askInput').removeAttribute('aria-activedescendant'); ui.pick = -1; document.body.classList.remove('asking'); }
function renderAsk() {
  const panel = $('askPanel'), q = $('askInput').value.trim();
  $('askInput').placeholder = t(ui.showChat && ui.chat.length ? 'askFollow' : phone.matches ? 'askShort' : 'askPlaceholder');
  if (panel.hidden) return;
  document.body.classList.add('asking');
  $('askInput').setAttribute('aria-expanded', 'true');
  ui.results = [];
  if (q) renderResults(panel, q);
  else if (ui.showChat && ui.chat.length) renderChat(panel);
  else renderStart(panel);
}
const targetPicker = () => h('div', { class: 'to' }, h('span', { text: t('addsTo') }),
  h('select', { 'aria-label': t('addsTo'), 'data-k': 'to-day', onchange: e => pickDay(e.target.value) }, DAYS.map(d => h('option', { value: d, selected: d === ui.day, text: t(d) }))),
  h('select', { 'aria-label': t('addsTo'), 'data-k': 'to-slot', onchange: e => { ui.slot = e.target.value; render(); } }, SLOTS.map(s => h('option', { value: s, selected: s === ui.slot, text: t(s) }))),
  h('span', { class: 'grow' }), iconBtn('x', t('close'), () => { closeAsk(); $('askInput').blur(); }));
/* After adding a food the field is ready for the next one: typing replaces the last search. */
function pickResult(id, n) {
  ui.pick = n;
  addFood(id, ui.day, ui.slot);
  if (matchMedia('(pointer: fine)').matches || document.activeElement === $('askInput')) { $('askInput').focus({ preventScroll: true }); $('askInput').select(); }
}
function resultRow(id, n) {
  const i = itemOf(id), have = weekDays(ui.monday)[ui.day][ui.slot].filter(x => x === id).length;
  return draggable(h('li', { role: 'option', id: 'opt-' + n, 'aria-selected': String(ui.pick === n), class: [ui.pick === n && 'pick', ui.flash.has(rowKey(ui.day, ui.slot, id)) && 'flash'].filter(Boolean).join(' ') || null, onclick: () => pickResult(id, n) },
    h('span', { class: 'em', text: i.emoji }), h('span', { class: 'grow' }, i.short, i.detail && !i.combo && h('small', { text: ' ' + [i.brand, i.detail, ...(i.stores || []).slice(0, 3)].filter(Boolean).join(', ') })), have > 0 && h('small', { class: 'have' }, icon('check'), t(ui.slot) + ' ×' + have), h('small', { class: 'n', text: kcal(i.cal) + ' ' + t('kcal') + ', ' + Math.round(i.p) + ' ' + t('g') + ' ' + t('prot') }), icon('plus')), { id });
}
function renderStart(panel) {
  const often = usualFoods(weekDays(ui.monday)).slice(0, 6);
  ui.results = often.map(id => ({ id }));
  const q = [t('q1', { day: t(ui.day) }), t('q2'), t('q3', { day: t(ui.day) }), t('q4')];
  fill(panel, targetPicker(),
    h('h3', { text: t('tryAsking') }), h('div', { class: 'chips' }, q.map(s => h('button', { type: 'button', class: 'chip', onclick: () => ask(s) }, icon('spark'), h('span', { text: s })))),
    often.length > 0 && h('h3', { text: t('usuals') }), h('ul', { class: 'results', role: 'listbox', 'aria-label': t('usuals') }, often.map(resultRow)),
    h('p', { class: 'fine', text: t('aiNote') }));
}
function renderResults(panel, q) {
  const ids = searchFoods(q, phone.matches ? 8 : 12), question = !ids.length;
  ui.results = question ? [{ ask: q }, ...ids.map(id => ({ id }))] : [...ids.map(id => ({ id })), { ask: q }];
  if (ui.pick >= ui.results.length || ui.pick < 0) ui.pick = 0;
  fill(panel, targetPicker(), h('ul', { class: 'results', role: 'listbox', 'aria-label': t('foods') }, ui.results.map((r, n) => (r.id ? resultRow(r.id, n)
    : h('li', { role: 'option', id: 'opt-' + n, 'aria-selected': String(ui.pick === n), class: 'ask-opt' + (ui.pick === n ? ' pick' : ''), onclick: () => ask(q) }, icon('spark'), h('span', { class: 'grow', text: t('askAiAbout', { q }) }))))),
    !ids.length && h('p', { class: 'fine', text: t('noFood', { q }) }), !ids.length && btn('quiet small', t('newFood'), () => foodDialog(q), 'plus'));
  $('askInput').setAttribute('aria-activedescendant', 'opt-' + ui.pick);
}
/* AI answers are plain text with, at most, "- " lists and **bold**. A food id the AI wrote out ("combo:combo_chicken_soup") reads as the food's name. */
const namesForIds = s => s.replace(/(?:combo:)?[a-z0-9]+(?:_[a-z0-9]+)+(?:@\w+)?/g, id => (itemOf(id) || itemOf('combo:' + id) || { short: id }).short);
function answerNodes(text) {
  const line = s => namesForIds(s).split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? h('b', { text: x }) : x));
  const out = [];
  for (const raw of text.split('\n')) {
    const s = raw.trim(), li = /^[-*•]\s+(.*)/.exec(s);
    if (!s) continue;
    if (li) { if (!out.length || out[out.length - 1].tagName !== 'UL') out.push(h('ul', {})); out[out.length - 1].append(h('li', {}, line(li[1]))); } else out.push(h('p', {}, line(s)));
  }
  return out;
}
const isApplied = x => !!x.at;
function renderChat(panel) {
  fill(panel, h('div', { class: 'to' }, h('span', { class: 'grow', text: t('advisor') }), btn('quiet small', t('newChat'), () => { stopAsking(); ui.chat = []; ui.showChat = false; openAsk(); }), iconBtn('x', t('close'), () => { closeAsk(); $('askInput').blur(); })),
    h('div', { class: 'chat', 'aria-live': 'polite' }, ui.chat.map(m => {
      if (m.who === 'you') return h('p', { class: 'said', text: m.text });
      if (m.who === 'wait') return h('p', { class: 'wait' }, icon('spark'), t('thinking'), btn('quiet small', t('stop'), stopAsking));
      const fitsPlan = x => !!effectOf(weekDays(m.monday), x.c), left = (m.changes || []).filter(x => !isApplied(x) && fitsPlan(x));
      return h('div', { class: 'answer' }, m.error && h('p', { class: 'fine', text: t(m.error === 'limit' ? 'aiLimit' : 'aiFail') }), answerNodes(m.text),
        m.changes && m.changes.length > 0 && h('div', { class: 'proposal' }, h('div', { class: 'tips-head' }, h('h3', { class: 'grow', text: t('proposed') }), left.length > 1 && btn('main small', t('applyAll'), () => applyList(m.monday, left.map(x => x.c), left))),
          h('ul', { class: 'changes' }, m.changes.map(x => changeRow({ ...x.c, effect: isApplied(x) && x.effect }, m.monday, isApplied(x) ? h('span', { class: 'ok' }, icon('check'), t('applied')) : !fitsPlan(x) ? h('small', { text: t('noFit') }) : btn('small', t('apply'), () => applyList(m.monday, [x.c], [x]), null, { 'aria-label': t('apply') + ': ' + changeText(x.c) }))))),
        m === ui.chat[ui.chat.length - 1] && (m.followups || []).length > 0 && h('div', { class: 'chips' }, m.followups.map(s => h('button', { type: 'button', class: 'chip', onclick: () => ask(s) }, icon('spark'), h('span', { text: s })))));
    })));
  const last = panel.querySelector('.chat').lastElementChild;
  if (last && ui.scrollChat) { panel.scrollTop = last.offsetTop - 90; ui.scrollChat = false; }
}
function stopAsking() { if (ui.asking) ui.asking.abort(); ui.asking = null; ui.chat = ui.chat.filter(m => m.who !== 'wait'); renderAsk(); }
/* Without the AI, answer from the numbers: what stands out about the day, and what would help. */
function localAnswer() {
  const days = weekDays(ui.monday), ids = dayIds(days[ui.day]), T = planTargets(), s = totals(ids), found = dayFindings(ids, T);
  return { text: `${t(ui.day)}: ${kcal(s.cal)} ${t('kcal')}, ${t('protein').toLowerCase()} ${Math.round(s.p)} ${t('g')}, ${t('carbs').toLowerCase()} ${Math.round(s.c)} ${t('g')}, ${t('fat').toLowerCase()} ${Math.round(s.f)} ${t('g')}.\n` + (found.length ? found.map(([k, n]) => '- ' + t(k, { n })).join('\n') : ids.length ? t('onTarget') : t('emptyDay')), changes: suggestDay(days, ui.day, T, 3) };
}
async function ask(question) {
  question = question.trim().slice(0, 600);
  if (!question) return;
  if (ui.asking) stopAsking();
  const history = ui.chat.filter(m => m.who === 'you' || (m.who === 'advisor' && !m.error)).slice(-6).map(m => ({ role: m.who === 'you' ? 'user' : 'model', text: m.text.slice(0, 800) }));
  const monday = ui.monday, stop = new AbortController();
  ui.asking = stop;
  ui.chat.push({ who: 'you', text: question }, { who: 'wait' });
  $('askInput').value = '';
  ui.showChat = ui.scrollChat = true;
  openAsk();
  let r;
  try { r = await askAi(question, history, monday, ui.day, stop.signal); } catch (e) { return; } // stopped by the visitor
  if (ui.asking !== stop) return;
  ui.asking = null;
  ui.chat = ui.chat.filter(m => m.who !== 'wait');
  if (r.error) r = { ...localAnswer(), error: r.error };
  ui.chat.push({ who: 'advisor', text: r.text, error: r.error, monday, changes: (r.changes || []).map(c => ({ c })), followups: r.followups || [] });
  ui.scrollChat = true;
  renderAsk();
}

/* ---------- menus and dialogs ---------- */
function openMenu(anchor, items) {
  document.querySelectorAll('.menu').forEach(m => m.remove());
  const close = back => { menu.remove(); removeEventListener('pointerdown', away, true); if (back) anchor.isConnected ? anchor.focus() : null; };
  const menu = h('div', { class: 'menu', role: 'menu', onkeydown: e => {
    const all = [...menu.children], n = all.indexOf(document.activeElement);
    if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); close(true); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); all[(n + (e.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length].focus(); }
  } }, items.map(([label, run]) => h('button', { type: 'button', role: 'menuitem', text: label, onclick: () => { close(true); run(); } })));
  const away = e => { if (!menu.contains(e.target)) close(); };
  document.body.append(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(r.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)) + 'px';
  menu.style.top = (r.bottom + menu.offsetHeight + 8 > innerHeight ? r.top - menu.offsetHeight - 4 : r.bottom + 4) + 'px';
  menu.firstChild.focus();
  addEventListener('pointerdown', away, true);
}
function dialog(title, ...body) {
  const d = h('dialog', { 'aria-label': title, onclose: () => d.remove(), onclick: e => { if (e.target === d) d.close(); } }, h('div', { class: 'dialog' }, h('header', {}, h('h2', { class: 'grow', text: title }), iconBtn('x', t('close'), () => d.close())), ...body));
  document.body.append(d);
  d.showModal();
  return d;
}
/* Copy a meal, a day or a week to other places. One click per place. */
function copyDialog(kind, slot, monday) {
  const from = monday || ui.monday, src = clone(weekDays(from)), day = ui.day;
  const name = kind === 'week' ? weekTitle(from) : kind === 'day' ? t(day) : t(slot) + ', ' + t(day);
  const mondays = [0, 7, 14, 21].map(n => addDays(TODAY.monday, n));
  const put = (b, m, dd) => {
    change(() => {
      if (kind === 'week') { weeks[m] = { basis: PLAN.updated || '', days: clone(src) }; return; }
      const days = ownDays(m);
      if (kind === 'day') days[dd] = clone(src[day]); else days[dd][slot] = [...src[day][slot]];
    });
    b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
    render();
  };
  const d = dialog(t('copyTitle', { x: name }), h('p', { class: 'fine', text: t('copyHint') }),
    kind === 'week' ? h('div', { class: 'copy-weeks' }, mondays.filter(m => m !== from).map(m => h('button', { type: 'button', class: 'pick-btn', text: (weekName(m) ? weekName(m) + ', ' : '') + weekTitle(m), onclick: e => put(e.currentTarget, m) })))
      : mondays.map(m => h('div', { class: 'copy-week' }, h('h3', { text: (weekName(m) ? weekName(m) + ', ' : '') + weekTitle(m) }), h('div', { class: 'copy-days' }, DAYS.map(dd => h('button', { type: 'button', class: 'pick-btn', disabled: m === from && dd === day, 'aria-label': t(dd) + ' ' + dateText(dateOf(m, dd)), text: fromIso(dateOf(m, dd)).toLocaleDateString(LANG_LOCALE[lang], { weekday: 'short', day: 'numeric' }), onclick: e => put(e.currentTarget, m, dd) }))))),
    h('footer', {}, btn('main', t('done'), () => d.close())));
}
async function copyText(text, el) {
  try { await navigator.clipboard.writeText(text); el.querySelector('span').textContent = t('copied'); } catch (e) {
    const box = h('textarea', { class: 'copy-box', readonly: true, rows: 6 });
    box.value = text;
    el.after(h('p', { class: 'fine', text: t('copyFail') }), box);
    box.select();
  }
}
function shoppingDialog() {
  const list = shoppingList(ui.monday);
  dialog(t('shopping') + ', ' + weekTitle(ui.monday),
    list.length ? h('div', { class: 'shop' }, list.map(g => h('section', {}, h('h3', { text: t(g.cat) }), h('ul', {}, g.rows.map(r => h('li', {}, h('label', {}, h('input', { type: 'checkbox' }), h('span', { class: 'em', text: r.emoji }), h('span', { class: 'grow', text: r.name }), h('small', { text: r.amount })))))))) : h('p', { text: t('nothing') }),
    list.length > 0 && h('footer', {}, btn('main', t('copyBtn'), e => copyText(shoppingText(ui.monday), e.currentTarget))));
}
function exportDialog() {
  let month = false;
  const range = () => (month ? [0, 7, 14, 21].map(n => addDays(TODAY.monday, n)) : [ui.monday]);
  const status = h('p', { class: 'fine', role: 'status' });
  const run = fn => async () => {
    status.textContent = t('working');
    try { status.textContent = t('saved', { x: await fn(range()) }); } catch (e) { status.textContent = t('pdfFail'); }
  };
  const row = (label, sub, onclick) => h('li', {}, h('button', { type: 'button', class: 'export', onclick }, h('span', { text: label }), sub && h('small', { text: sub })));
  dialog(t('exportNav'),
    h('ul', { class: 'exports' },
      row(t('exLink'), t('exLinkSub'), e => copyText(location.href.split('#')[0] + '#' + weekToHash(weekDays(ui.monday)), e.currentTarget)),
      row(t('exClaude'), t('exClaudeSub'), e => copyText(advisorText(ui.monday), e.currentTarget))),
    h('fieldset', {}, h('legend', { text: t('exWhat') }), [[false, 'exWeek'], [true, 'exMonth']].map(([v, k]) => h('label', {}, h('input', { type: 'radio', name: 'range', checked: v === month, onchange: () => { month = v; } }), t(k)))),
    h('ul', { class: 'exports two' }, row(t('exTxt'), '.txt', run(exportTxt)), row(t('exWord'), '.doc', run(exportWord)), row(t('exPdf'), '.pdf', run(exportPdfText)), row(t('exCards'), '.pdf', run(exportPdfCards))), status);
}
function foodDialog(name) {
  const input = (id, label, extra) => h('label', { class: 'field' }, h('span', { text: label }), h('input', { name: id, autocomplete: 'off', ...extra }));
  const n = { type: 'number', min: 0, max: 5000, step: 'any', inputmode: 'decimal' };
  const form = h('form', { class: 'food-form', onsubmit: e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form));
    const f = cleanCustomFood({ id: 'custom_' + fold(v.name).replace(/[^a-z0-9]+/g, '_').slice(0, 30) + '_' + Date.now(), name: v.name.trim(), emoji: v.emoji.trim(), cat: v.cat, cal: v.cal, p: v.p, c: v.c, f: v.f });
    if (!f) return;
    customFoods.push(f);
    saveCustomFoods();
    d.close();
    ui.group = f.cat;
    ui.meal = 'All';
    addFood(f.id, ui.day, ui.slot);
  } },
  h('div', { class: 'two' }, input('name', t('fName'), { required: true, maxlength: 60, value: typeof name === 'string' ? name : '' }), input('emoji', t('fEmoji'), { maxlength: 8, value: '🍽️' })),
  h('label', { class: 'field' }, h('span', { text: t('fGroup') }), h('select', { name: 'cat' }, ['Custom', 'Fruits', 'Vegetables', 'Grains', 'Protein', 'Dairy', 'Meals', 'Snacks', 'Drinks', 'Condiments'].map(c => h('option', { value: c, text: t(c) })))),
  h('fieldset', {}, h('legend', { text: t('fPer') }), h('div', { class: 'four' }, input('cal', t('fCal') + ', ' + t('kcal'), { ...n, required: true }), input('p', t('protein') + ', ' + t('g'), { ...n, value: 0 }), input('c', t('carbs') + ', ' + t('g'), { ...n, value: 0 }), input('f', t('fat') + ', ' + t('g'), { ...n, value: 0 }))),
  h('p', { class: 'fine', text: t('addsTo') + ' ' + target() }),
  h('footer', {}, h('button', { class: 'btn main', type: 'submit', text: t('save') })));
  const d = dialog(t('newFood'), form);
}

/* ---------- notices above the plan ---------- */
function renderNotice() {
  const box = $('notice');
  box.replaceChildren();
  const show = (text, ...actions) => box.append(h('div', { class: 'notice' }, h('p', { class: 'grow', text }), ...actions));
  const drop = () => { ui.shared = null; history.replaceState(null, '', location.pathname + location.search); render(); };
  if (ui.shared) show(t('sharedIntro'), btn('main small', t('sharedUse'), () => { const days = ui.shared; const done = change(() => { weeks[TODAY.monday] = { basis: PLAN.updated || '', days }; }); ui.monday = TODAY.monday; toast(t('msgApplied', { n: 1 }), done); drop(); }), btn('small', t('sharedNo'), drop));
}

/* ---------- draw everything, keep the keyboard focus where it was ---------- */
function render() {
  checkDate();
  const focus = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null;
  document.documentElement.lang = lang;
  // a week from a link is shown for reading only, until it is taken or dismissed
  if (ui.shared) { ui.view = 'plan'; ui.monday = TODAY.monday; }
  for (const el of [$('view'), $('side'), document.querySelector('.bar')]) el.inert = !!ui.shared;
  const days = ui.shared || weekDays(ui.monday);
  // working in the week board: hold it still while the day above it gets taller or shorter
  const board = document.querySelector('.week'), at = board && board.getBoundingClientRect().top;
  const hold = board && scrollY > 0 && (at < innerHeight / 2 || board.contains(document.activeElement));
  renderSide();
  renderNotice();
  $('view').replaceChildren(...(ui.view === 'month' ? [renderMonth()] : [h('div', { class: 'top' }, renderDay(days), h('aside', { class: 'aside' }, renderTips(days), renderSaved())), renderWeek(days)]));
  if (hold && document.querySelector('.week')) scrollBy({ top: document.querySelector('.week').getBoundingClientRect().top - at, behavior: 'instant' });
  fit();
  renderPop(days);
  $('foot').replaceChildren(h('div', {}, storeFoods.length > 0 && h('p', {}, h('b', { text: t('realTitle') }), ' ' + t('realText', { n: kcal(storeFoods.length), date: dateText(PRODUCTS.date, { day: 'numeric', month: 'long', year: 'numeric' }) }) + ' ', h('a', { href: 'https://world.openfoodfacts.org', text: 'Open Food Facts' }), ' (', h('a', { href: 'https://opendatacommons.org/licenses/odbl/1-0/', text: 'ODbL' }), ').'), h('p', { text: t('footer') })), h('a', { href: 'https://alkor.dev', text: 'alkor.dev' }));
  $('askBtn').replaceChildren(icon('spark'), h('span', { text: t('askAi') }));
  $('askInput').setAttribute('aria-label', t('askPlaceholder'));
  $('menuBtn').setAttribute('aria-label', t('menu'));
  renderAsk();
  ui.flash.clear();
  if (focus) { const el = [...document.querySelectorAll('[data-k]')].find(x => x.dataset.k === focus); (el || $('main')).focus({ preventScroll: true }); }
}

/* ---------- start ---------- */
$('menuBtn').append(icon('menu'));
$('askIcon').append(icon('search'));
$('menuBtn').addEventListener('click', openDrawer);
$('shade').addEventListener('click', closeDrawer);
const showAsk = () => { if ($('askPanel').hidden) { $('askPanel').hidden = false; renderAsk(); } };
for (const on of ['focus', 'click']) $('askInput').addEventListener(on, showAsk);
$('askInput').addEventListener('input', () => { ui.pick = $('askInput').value.trim() ? 0 : -1; $('askPanel').hidden = false; renderAsk(); });
$('askInput').addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (e.target.value) { e.target.value = ''; ui.pick = -1; renderAsk(); } else { closeAsk(); e.target.blur(); } }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && ui.results.length) {
    e.preventDefault();
    showAsk();
    ui.pick = ui.pick < 0 ? (e.key === 'ArrowDown' ? 0 : ui.results.length - 1) : (ui.pick + (e.key === 'ArrowDown' ? 1 : -1) + ui.results.length) % ui.results.length;
    renderAsk();
    $('askInput').setAttribute('aria-activedescendant', 'opt-' + ui.pick);
    const el = $('opt-' + ui.pick);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
});
$('askForm').addEventListener('submit', e => {
  e.preventDefault();
  if ($('askPanel').hidden) { showAsk(); return; } // first show what Enter would do
  const r = ui.results[ui.pick];
  if (r && r.id) pickResult(r.id, ui.pick); else if ($('askInput').value.trim()) ask($('askInput').value);
});
$('askBtn').addEventListener('click', () => { const q = $('askInput').value.trim(); if (q) ask(q); else { ui.showChat = ui.chat.length > 0; openAsk(); } });
document.addEventListener('pointerdown', e => { if (ui.win && !e.target.closest('.pop, .chipfood, .toasts')) { ui.win = null; const pop = document.querySelector('.pop'); if (pop) pop.remove(); document.querySelectorAll('.chipfood.on').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-expanded', 'false'); }); } });
document.addEventListener('pointerdown', e => { if (!$('askPanel').hidden && !e.target.closest('.ask, .toasts, .menu, dialog')) closeAsk(); });
document.addEventListener('keydown', e => {
  const typing = e.target.closest && e.target.closest('input, textarea, select, dialog');
  if (e.key === 'Escape' && ui.win) { closePop(); return; }
  if (e.key === 'Escape') { closeDrawer(); if (!typing || (typing.tagName === 'SELECT' && typing.closest('.ask'))) closeAsk(); }
  if (!typing && e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); openAsk(); }
  if (!typing && e.key.toLowerCase() === 'z' && (e.ctrlKey || e.metaKey) && !e.shiftKey) { e.preventDefault(); undoLast(); }
});
for (const q of [phone, drawerMode]) q.addEventListener('change', () => { closeDrawer(); render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && checkDate(true)) render(); });
// the plan or the own foods were changed in another tab: show that, so this tab does not write over it
addEventListener('storage', e => {
  if (e.key === WEEKS_KEY) { weeks = e.newValue ? loadWeeks() : {}; undoStack.length = 0; } else if (e.key === 'ifc_custom_foods_v1') loadCustomFoods(); else return;
  render();
});
// the shop products come after the page is drawn, unless a saved plan or a link may hold some (js/start.js)
addEventListener('load', () => {
  if (storeFoods.length || typeof PRODUCTS === 'undefined') return;
  readProducts(PRODUCTS);
  indexFoods();
  render();
});
addEventListener('hashchange', () => { ui.shared = weekFromHash(location.hash); render(); });
render();
