#!/usr/bin/env node
// Checks the public data of food.alkor.dev before a push. No dependencies.
//   node scripts/check.mjs
// 1. data/foods.js and data/plan.js load, and every food id used by the combos,
//    meal tags and plan exists in the food database.
// 2. Nothing personal is in this repo: no intake logs, weight or profile files,
//    and no such fields in the plan. (Those live in the private food-data repo;
//    everything in this repo is served publicly at food.alkor.dev.)
// 3. Pages load scripts only from files on this site (no inline code, no CDN),
//    and carry a Content-Security-Policy that enforces it.
// 4. No keys, tokens or email addresses in any file (vendor/ license headers excepted).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const bad = m => problems.push(m);

function load(rel, names) {
  const code = fs.readFileSync(path.join(root, rel), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  // top-level const is not visible on the context object, so export it explicitly
  vm.runInContext(code + '\n;' + names.map(n => `this.${n} = ${n};`).join(''), ctx);
  return ctx;
}

let foods, plan;
try { foods = load('data/foods.js', ['BUILTIN_FOODS', 'MEAL_TAGS', 'COMBOS']); } catch (e) { bad(`data/foods.js does not load: ${e.message}`); }
try { plan = load('data/plan.js', ['PLAN']).PLAN; } catch (e) { bad(`data/plan.js does not load: ${e.message}`); }

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const SLOTS = ['Morning', 'Afternoon', 'Night'];

if (foods) {
  const ids = new Set();
  for (const f of foods.BUILTIN_FOODS) {
    if (ids.has(f.id)) bad(`duplicate food id "${f.id}"`);
    ids.add(f.id);
    for (const k of ['name', 'cat']) if (typeof f[k] !== 'string' || !f[k]) bad(`food "${f.id}": missing ${k}`);
    for (const k of ['cal', 'p', 'c', 'f']) if (typeof f[k] !== 'number' || f[k] < 0) bad(`food "${f.id}": ${k} must be a number >= 0`);
    // calories against the macros: 4 kcal per g of protein and carbs, 9 per g of fat (fiber gives less, alcohol in drinks gives more)
    const gap = f.cal - (4 * f.p + 4 * f.c + 9 * f.f);
    if (Math.abs(gap) > Math.max(15, f.cal * 0.12) && !(f.cat === 'Drinks' && gap > 0)) bad(`food "${f.id}": ${f.cal} kcal does not match its macros (they give ${Math.round(f.cal - gap)})`);
    if (/[\u{1FAC3}-\u{1FACD}\u{1FADA}-\u{1FADF}]/u.test(f.emoji || '')) bad(`food "${f.id}": the emoji is too new for many phones (use Emoji 14 or older, or a colored circle)`);
    if (f.n !== undefined) {
      const EXTRA = ['fiber', 'sugar', 'satfat', 'salt', 'iron', 'calcium', 'magnesium', 'potassium', 'vitd', 'b12', 'folate', 'vitc'];
      if (typeof f.src !== 'string' || !f.src) bad(`food "${f.id}": has "n" but no "src" saying where the numbers came from`);
      for (const [k, v] of Object.entries(f.n)) {
        if (!EXTRA.includes(k)) bad(`food "${f.id}": unknown nutrient "${k}" in n`);
        else if (typeof v !== 'number' || v < 0) bad(`food "${f.id}": n.${k} must be a number >= 0 (leave it out when unknown, never 0)`);
      }
      // consistency with the macros already in the app (carbs include fiber and sugar, fat includes saturated fat)
      if (typeof f.n.fiber === 'number' && f.n.fiber > f.c + 0.6) bad(`food "${f.id}": fiber ${f.n.fiber} g is more than carbs ${f.c} g`);
      if (typeof f.n.sugar === 'number' && f.n.sugar > f.c + 0.6) bad(`food "${f.id}": sugar ${f.n.sugar} g is more than carbs ${f.c} g`);
      if (typeof f.n.satfat === 'number' && f.n.satfat > f.f + 0.6) bad(`food "${f.id}": saturated fat ${f.n.satfat} g is more than fat ${f.f} g`);
    }
  }
  const base = id => String(id).split('@')[0];
  for (const c of foods.COMBOS) for (const i of c.items) if (!ids.has(base(i))) bad(`combo "${c.id}": unknown food "${i}"`);
  for (const c of foods.COMBOS) for (const i of c.show || []) if (!c.items.includes(i)) bad(`combo "${c.id}": shows "${i}", which is not in the dish`);
  for (const id of Object.keys(foods.MEAL_TAGS)) if (!ids.has(id)) bad(`MEAL_TAGS: unknown food "${id}"`);
  const comboIds = new Set(foods.COMBOS.map(c => c.id));
  if (comboIds.size !== foods.COMBOS.length) bad('two combos have the same id: ' + foods.COMBOS.map(c => c.id).filter((id, n, all) => all.indexOf(id) !== n).join(', '));
  const checkDay = (where, day) => {
    for (const slot of Object.keys(day || {})) {
      if (!SLOTS.includes(slot)) { bad(`${where}: unknown slot "${slot}"`); continue; }
      for (const id of day[slot]) {
        if (String(id).startsWith('combo:')) { if (!comboIds.has(id.slice(6))) bad(`${where}: unknown combo "${id}"`); }
        else if (!ids.has(base(id))) bad(`${where}: unknown food "${id}"`);
      }
    }
  };
  if (plan) {
    if (!plan.template) bad('PLAN.template is missing');
    for (const d of DAYS) if (plan.template && !plan.template[d]) bad(`PLAN.template: ${d} is missing`);
    for (const d of DAYS) checkDay(`PLAN.template.${d}`, plan.template && plan.template[d]);
    for (const w of plan.weeks || []) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(w.start) || new Date(w.start + 'T00:00:00').getDay() !== 1) bad(`PLAN.weeks: start "${w.start}" must be a Monday, YYYY-MM-DD`);
      for (const d of Object.keys(w.days || {})) { if (!DAYS.includes(d)) bad(`PLAN.weeks ${w.start}: unknown day "${d}"`); checkDay(`PLAN.weeks ${w.start}.${d}`, w.days[d]); }
    }
    for (const [i, p] of (plan.previous || []).entries()) for (const d of Object.keys(p)) { if (!DAYS.includes(d)) bad(`PLAN.previous ${i}: unknown day "${d}"`); checkDay(`PLAN.previous ${i}.${d}`, p[d]); }
    const allowedKeys = ['updated', 'targets', 'template', 'weeks', 'previous'];
    for (const k of Object.keys(plan)) if (!allowedKeys.includes(k)) bad(`PLAN has an unexpected key "${k}" (only ${allowedKeys.join(', ')} are public)`);
    const t = plan.targets || {};
    for (const k of Object.keys(t)) if (!['kcal', 'protein_pct', 'carbs_pct', 'fat_pct'].includes(k)) bad(`PLAN.targets has an unexpected key "${k}"`);
    const pcts = ['protein_pct', 'carbs_pct', 'fat_pct'].map(k => t[k]);
    if (pcts.every(v => typeof v === 'number') && Math.round(pcts.reduce((a, b) => a + b, 0)) !== 100) bad('PLAN.targets: protein, carbs and fat percentages must add up to 100');
  }
}

// the shop products: made by scripts/build-products.mjs
{
  const P = load('data/products.js', ['PRODUCTS']).PRODUCTS, codes = new Set();
  if (!fs.readFileSync(path.join(root, 'js/start.js'), 'utf8').includes(`data/products.js?v=${P.date}'`)) bad(`js/start.js: load data/products.js?v=${P.date}, or browsers keep the old file`);
  for (const row of P.rows.split('\n')) {
    const c = row.split('|'), [code, name, brand, kind, shops] = c, [cal, p, carb, f] = c.slice(5, 9).map(Number);
    if (c.length !== 11 || !/^\d{8,14}$/.test(code) || codes.has(code) || !name || !brand || !P.kinds[kind] || [...shops].some(s => !P.stores[parseInt(s, 36)])) bad(`data/products.js: broken or repeated row "${row}"`);
    else if (![cal, p, carb, f].every(n => n >= 0) || cal > 905 || p + carb + f > 101) bad(`data/products.js: impossible values in "${row}"`);
    codes.add(code);
  }
}

// no personal files or fields in this (public) repo
const FORBIDDEN_PATH = /(^|\/)(log|logs|body|history|profile|weight|intake|memory)([\/._-]|$)/i;
const GUIDE_TEMPLATE_FILES = ['guide/template/profile.example.json', 'guide/template/targets.example.json', 'guide/template/advice-latest.example.json', 'guide/template/memory.example.json', 'guide/template/weight.example.csv'];
function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const full = path.join(dir, name);
    const rel = path.relative(root, full).split(path.sep).join('/');
    if (fs.statSync(full).isDirectory()) walk(full, out); else out.push(rel);
  }
  return out;
}
for (const rel of walk(root)) {
  if (rel === 'scripts/check.mjs') continue;
  // the public guide ships empty starter files; allow exactly these
  if (GUIDE_TEMPLATE_FILES.includes(rel)) continue;
  if (FORBIDDEN_PATH.test(rel)) bad(`${rel}: looks like personal data (intake, weight or profile). Those belong in the private food-data repo`);
}

// the guide's starter files must stay empty: no numbers or text typed into them
{
  const emptyish = (v, where) => {
    if (v === null || v === '' || (Array.isArray(v) && v.length === 0)) return;
    if (Array.isArray(v)) return v.forEach((x, i) => emptyish(x, where + '[' + i + ']'));
    if (v && typeof v === 'object') return Object.entries(v).forEach(([k, x]) => { if (k !== 'reference_adult' && !(k === 'reason' && where.includes('targets.example.json')) && !(k === 'language')) emptyish(x, where + '.' + k); });
    bad(`${where}: starter file has a value (${JSON.stringify(v)}); it must stay an empty template`);
  };
  for (const f of GUIDE_TEMPLATE_FILES.filter(f => f.endsWith('.json'))) {
    try { emptyish(JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')), f); } catch (e) { bad(`${f}: ${e.message}`); }
  }
  const csv = fs.readFileSync(path.join(root, 'guide/template/weight.example.csv'), 'utf8').trim();
  if (csv !== 'date,weight_kg,waist_cm') bad('guide/template/weight.example.csv: must contain only the header line');
}

// pages: scripts only from files on this site, and a Content-Security-Policy that enforces it
for (const rel of walk(root).filter(f => f.endsWith('.html') && !f.startsWith('vendor/'))) {
  const html = fs.readFileSync(path.join(root, rel), 'utf8');
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/i);
  if (!csp) bad(`${rel}: missing the Content-Security-Policy meta tag`);
  else if ((csp[1].match(/script-src([^;]*)/) || [, ''])[1].trim() !== "'self'") bad(`${rel}: the CSP must say script-src 'self' and nothing else`);
  for (const tag of html.match(/<script\b[^>]*>/gi) || []) {
    const src = tag.match(/\bsrc="([^"]*)"/i);
    if (!src) bad(`${rel}: inline <script> found; put the code in a .js file (the CSP blocks inline scripts)`);
    else if (/^(https?:)?\/\//i.test(src[1])) bad(`${rel}: script loaded from another site (${src[1]}); copy it into vendor/ instead`);
  }
}

// nothing that looks like a key, token or email address (third-party license headers in vendor/ excepted)
const SECRET = /(AIza[0-9A-Za-z_-]{30,}|sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|xox[abpr]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/;
for (const rel of walk(root)) {
  if (rel.startsWith('vendor/') || rel === 'scripts/check.mjs' || rel === 'api/config.php') continue;
  const text = fs.readFileSync(path.join(root, rel), 'utf8');
  if (SECRET.test(text)) bad(`${rel}: contains something that looks like a key or token`);
  const mail = text.match(EMAIL);
  if (mail) bad(`${rel}: contains an email address (${mail[0]})`);
}
if (!fs.readFileSync(path.join(root, '.gitignore'), 'utf8').split(/\r?\n/).includes('api/config.php')) bad('.gitignore must list api/config.php (the server-only key file)');

if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`ok: ${foods ? foods.BUILTIN_FOODS.length : 0} foods, ${foods ? foods.COMBOS.length : 0} combos, plan ${plan ? plan.updated : '?'}`);
