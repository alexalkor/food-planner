#!/usr/bin/env node
// Validates every data file and rebuilds summary.json.
//   node tools/check.mjs          validate + rebuild summary.json
//   node tools/check.mjs --check  validate only; exit 1 on problems
// No dependencies. Run from anywhere; paths are relative to the repo root.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const problems = [];
const bad = (file, msg) => problems.push(`${file}: ${msg}`);

const NUTRIENTS = ['kcal','p','c','f','fiber','sugar','satfat','salt','iron','calcium','magnesium','potassium','vitd','b12','folate','vitc'];
const SLOTS = ['Morning', 'Afternoon', 'Night'];
const CONFIDENCE = ['measured', 'estimated', 'label'];
const isNum = v => typeof v === 'number' && Number.isFinite(v);
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

function readJson(rel) {
  try { return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')); }
  catch (e) { bad(rel, `cannot read as JSON (${e.message})`); return null; }
}

// --- single files -----------------------------------------------------------
for (const f of ['profile.json', 'targets.json', 'advice/latest.json']) {
  const d = readJson(f);
  if (d !== null && (typeof d !== 'object' || Array.isArray(d))) bad(f, 'must be a JSON object');
}

// --- memory -----------------------------------------------------------------
const memory = readJson('memory.json');
if (memory) {
  const shape = { likes: ['food', 'since', 'said'], dislikes: ['food', 'since', 'said'], rules: ['text', 'since', 'said'], answers: ['date', 'food', 'slot', 'answer', 'said'] };
  for (const [list, keys] of Object.entries(shape)) {
    if (!Array.isArray(memory[list])) { bad('memory.json', `"${list}" must be a list`); continue; }
    memory[list].forEach((x, i) => {
      for (const k of keys) if (typeof x[k] !== 'string' || !x[k]) bad(`memory.json ${list} ${i + 1}`, `needs "${k}"`);
      if (!isDate(x.since || x.date)) bad(`memory.json ${list} ${i + 1}`, 'date must be YYYY-MM-DD');
      if (list === 'answers' && !['yes', 'no'].includes(x.answer)) bad(`memory.json answers ${i + 1}`, 'answer must be yes or no');
    });
  }
}

const targets = readJson('targets.json');
if (targets && !(targets.current && typeof targets.current === 'object' && targets.current.daily)) {
  bad('targets.json', 'needs current.daily');
}

// --- weight -----------------------------------------------------------------
const weights = [];
try {
  const lines = fs.readFileSync(path.join(root, 'body/weight.csv'), 'utf8').split(/\r?\n/).filter(Boolean);
  if (lines[0] !== 'date,weight_kg,waist_cm') bad('body/weight.csv', 'header must be date,weight_kg,waist_cm');
  let prev = '';
  lines.slice(1).forEach((line, i) => {
    const [date, kg, waist = ''] = line.split(',');
    const where = `body/weight.csv line ${i + 2}`;
    if (!isDate(date)) return bad(where, `bad date "${date}"`);
    if (!(Number(kg) > 20 && Number(kg) < 400)) return bad(where, `weight_kg "${kg}" is not plausible`);
    if (waist !== '' && !(Number(waist) > 30 && Number(waist) < 250)) return bad(where, `waist_cm "${waist}" is not plausible`);
    if (date <= prev) bad(where, 'dates must be in increasing order, one per day');
    prev = date;
    weights.push({ date, weight_kg: Number(kg), waist_cm: waist === '' ? null : Number(waist) });
  });
} catch (e) { bad('body/weight.csv', `cannot read (${e.message})`); }

// --- daily logs -------------------------------------------------------------
const days = [];
const logDir = path.join(root, 'log');
for (const year of fs.existsSync(logDir) ? fs.readdirSync(logDir).sort() : []) {
  const yearDir = path.join(logDir, year);
  if (!fs.statSync(yearDir).isDirectory()) continue;
  for (const name of fs.readdirSync(yearDir).sort()) {
    if (name === '.gitkeep') continue;
    const rel = `log/${year}/${name}`;
    const m = name.match(/^(\d{4}-\d{2}-\d{2})\.json$/);
    if (!m || !isDate(m[1]) || m[1].slice(0, 4) !== year) { bad(rel, 'file name must be log/YYYY/YYYY-MM-DD.json'); continue; }
    const d = readJson(rel);
    if (!d) continue;
    if (d.date !== m[1]) bad(rel, `"date" is ${JSON.stringify(d.date)}, file name says ${m[1]}`);
    if (!Array.isArray(d.items)) { bad(rel, '"items" must be a list'); continue; }
    if (d.water_ml !== undefined && !(isNum(d.water_ml) && d.water_ml >= 0)) bad(rel, 'water_ml must be a number >= 0');
    const totals = Object.fromEntries(NUTRIENTS.map(k => [k, null]));
    const unconfident = { measured: 0, estimated: 0, label: 0 };
    d.items.forEach((it, i) => {
      const where = `${rel} item ${i + 1}`;
      if (!it || typeof it !== 'object') return bad(where, 'must be an object');
      if (!SLOTS.includes(it.slot)) bad(where, `slot must be one of ${SLOTS.join(', ')}`);
      if (it.time !== undefined && !/^\d{2}:\d{2}$/.test(it.time)) bad(where, 'time must be HH:MM');
      if (!(it.food || it.name)) bad(where, 'needs "food" (an id from foods.json) or "name"');
      if (!CONFIDENCE.includes(it.confidence)) bad(where, `confidence must be one of ${CONFIDENCE.join(', ')}`);
      else unconfident[it.confidence]++;
      if (it.grams !== undefined && !(isNum(it.grams) && it.grams > 0)) bad(where, 'grams must be a number > 0');
      const n = it.nutrients;
      if (!n || typeof n !== 'object') return bad(where, 'needs "nutrients"');
      for (const [k, v] of Object.entries(n)) {
        if (!NUTRIENTS.includes(k)) bad(where, `unknown nutrient "${k}"`);
        else if (!(isNum(v) && v >= 0)) bad(where, `nutrient ${k} must be a number >= 0`);
        else totals[k] = (totals[k] ?? 0) + v;
      }
      for (const k of ['kcal', 'p', 'c', 'f']) if (!isNum(n[k])) bad(where, `nutrients.${k} is required`);
      if (isNum(n.kcal) && n.kcal > 3000) bad(where, `kcal ${n.kcal} for one item looks wrong`);
    });
    for (const k of NUTRIENTS) if (totals[k] !== null) totals[k] = Math.round(totals[k] * 10) / 10;
    days.push({ date: d.date ?? m[1], items: d.items.length, water_ml: d.water_ml ?? null, totals, confidence: unconfident });
  }
}

// --- summary.json -----------------------------------------------------------
function avg(list, key) {
  const vals = list.map(x => x.totals[key]).filter(v => v !== null);
  return vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
}
function windowAvg(n) {
  if (!days.length) return null;
  const last = Date.parse(days[days.length - 1].date);
  const inside = days.filter(x => last - Date.parse(x.date) < n * 86400000);
  return { days_logged: inside.length, ...Object.fromEntries(NUTRIENTS.map(k => [k, avg(inside, k)])) };
}
days.sort((a, b) => a.date.localeCompare(b.date));
const summary = {
  built_by: 'tools/check.mjs',
  days,
  weight: weights,
  averages: { last_7_days: windowAvg(7), last_30_days: windowAvg(30) },
};

if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
if (!checkOnly) {
  fs.writeFileSync(path.join(root, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
}
console.log(`ok: ${days.length} day(s) logged, ${weights.length} weigh-in(s)${checkOnly ? '' : ', summary.json rebuilt'}`);
