#!/usr/bin/env node
// Turns what is remembered into ranked ideas for the next meal.
//   node tools/advise.mjs ../food-planner                 today, next meal by the clock
//   node tools/advise.mjs ../food-planner 2026-12-22 Night
// Reads the log, targets.json, profile.json, memory.json and the planner's food list
// and weekly plan. Writes advice/candidates.json. No dependencies, nothing leaves the disk.
// The numbers only rank. Claude still picks, checks the meal makes sense and says why.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const SLOTS = ['Morning', 'Afternoon', 'Night'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const base = id => String(id || '').split('@')[0];
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const round = n => Math.round(n * 10) / 10;

export function advise({ foods, tags, combos, plan, log, targets, profile, memory, date, slot }) {
  const byId = new Map(foods.map(f => [f.id, f]));
  const past = log.filter(d => d.date <= date).sort((a, b) => a.date.localeCompare(b.date));
  const today = past.find(d => d.date === date);

  // what is usual: eaten (counts double) and planned, per meal
  const usual = Object.fromEntries(SLOTS.map(s => [s, new Map()]));
  const last = new Map();
  const count = (s, id, n) => { if (byId.has(id)) usual[s].set(id, (usual[s].get(id) || 0) + n); };
  for (const d of past) for (const i of d.items) if (i.food) { count(i.slot, base(i.food), 2); last.set(base(i.food), d.date); }
  for (const day of Object.values(plan.template || {})) for (const s of SLOTS) for (const raw of new Set(day[s] || [])) {
    const combo = String(raw).startsWith('combo:') && combos.find(c => c.id === raw.slice(6));
    for (const id of new Set((combo ? combo.items : [raw]).map(base))) count(s, id, 1);
  }

  // hard limits first, then a "no" from the last 30 days
  const words = [...(profile.allergies || []), ...memory.dislikes.filter(x => !byId.has(x.food)).map(x => x.food)].filter(w => typeof w === 'string' && w.trim()).map(w => w.trim().toLowerCase());
  const never = new Set(memory.dislikes.map(x => x.food));
  const blocked = f => never.has(f.id) || words.some(w => f.name.toLowerCase().includes(w));
  const saidNo = new Set(memory.answers.filter(a => a.answer === 'no' && daysBetween(a.date, date) <= 30).map(a => a.food));
  const liked = new Set(memory.likes.map(x => x.food));

  // what today still has room for
  const goal = targets.current.daily;
  const eaten = { kcal: 0, p: 0, c: 0, f: 0 };
  for (const i of (today ? today.items : [])) for (const k in eaten) eaten[k] += i.nutrients[k] || 0;
  const left = Object.fromEntries(Object.keys(eaten).map(k => [k, goal[k] == null ? null : round(goal[k] - eaten[k])]));
  const mealsLeft = SLOTS.length - SLOTS.indexOf(slot);
  const room = left.kcal === null ? null : Math.max(150, left.kcal / mealsLeft);

  // low over the last 7 days: only from days that carry the number, and only from 3 days up
  const week = past.filter(d => d.date !== date && daysBetween(d.date, date) <= 7);
  const gaps = [];
  for (const k of Object.keys(goal)) {
    if (!goal[k] || ['sugar', 'satfat', 'salt', 'water_ml', 'kcal'].includes(k)) continue;
    const known = week.map(d => d.items.reduce((a, i) => (i.nutrients[k] === undefined ? a : (a || 0) + i.nutrients[k]), null)).filter(v => v !== null);
    if (known.length < 3) continue;
    const avg = known.reduce((a, b) => a + b, 0) / known.length;
    if (avg < 0.8 * goal[k]) gaps.push({ nutrient: k, average: round(avg), target: goal[k], days: known.length });
  }

  const had = new Set((today ? today.items : []).map(i => base(i.food)));
  const out = [];
  for (const f of foods) {
    if (blocked(f) || had.has(f.id) || f.cat === 'Condiments' || !(f.cal > 0)) continue;
    const times = usual[slot].get(f.id) || 0;
    if (!times && !liked.has(f.id) && !(tags[f.id] || []).includes(slot)) continue;
    const why = [];
    let score = Math.min(times, 6) * 0.08;
    if (times) why.push('usual at this meal');
    if (liked.has(f.id)) { score += 0.4; why.push('on the likes list'); }
    if (saidNo.has(f.id)) { score -= 1; why.push('said no in the last 30 days'); }
    if (left.p > 0) { const share = Math.min(1, f.p / Math.max(10, left.p / mealsLeft)); score += 0.5 * share; if (share > 0.5) why.push(round(f.p) + ' g protein'); }
    if (room !== null && f.cal > room) score -= (f.cal - room) / room;
    for (const g of gaps) { const v = g.nutrient in f ? f[g.nutrient] : (f.n || {})[g.nutrient]; if (v && v >= 0.1 * g.target) { score += 0.3 * Math.min(1, v / (g.target - g.average)); why.push(round(v) + ' ' + g.nutrient + ', low this week'); } }
    const ago = last.has(f.id) ? daysBetween(last.get(f.id), date) : null;
    if (ago !== null && ago <= 1) score -= 0.25;
    // only main meals get logged, so this is "not logged", and it means little before there is some history
    if (ago !== null && ago >= 14 && past.length >= 10) { score += 0.1; why.push('not logged for ' + ago + ' days'); }
    out.push({ food: f.id, name: f.name, kcal: f.cal, p: f.p, score: Math.round(score * 100) / 100, last_logged: last.get(f.id) || null, why });
  }
  out.sort((a, b) => b.score - a.score);
  const planned = ((plan.template || {})[DAYS[new Date(date + 'T12:00:00Z').getUTCDay()]] || {})[slot] || [];
  return {
    built_by: 'tools/advise.mjs', date, slot, days_logged: past.length,
    hard_limits: { allergies: profile.allergies || [], dislikes: memory.dislikes.map(x => x.food), rules: memory.rules.map(x => x.text) },
    eaten_today: Object.fromEntries(Object.entries(eaten).map(([k, v]) => [k, round(v)])), left_today: left, low_this_week: gaps, planned,
    usual: Object.fromEntries(SLOTS.map(s => [s, [...usual[s]].sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0])])),
    candidates: out.slice(0, 15),
  };
}

export function loadPlanner(dir) {
  const ctx = vm.createContext({});
  for (const [file, names] of [['data/foods.js', ['BUILTIN_FOODS', 'MEAL_TAGS', 'COMBOS']], ['data/plan.js', ['PLAN']]]) vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8') + '\n;' + names.map(n => `this.${n} = ${n};`).join(''), ctx);
  return { foods: ctx.BUILTIN_FOODS, tags: ctx.MEAL_TAGS, combos: ctx.COMBOS, plan: ctx.PLAN };
}

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const [planner, dateArg, slotArg] = process.argv.slice(2);
  if (!planner) { console.error('usage: node tools/advise.mjs <path to food-planner> [YYYY-MM-DD] [Morning|Afternoon|Night]'); process.exit(1); }
  const json = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
  const profile = json('profile.json');
  const now = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: profile.timezone || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const date = dateArg || `${now.year}-${now.month}-${now.day}`;
  const slot = slotArg || (now.hour < 11 ? 'Morning' : now.hour < 16 ? 'Afternoon' : 'Night');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !SLOTS.includes(slot)) { console.error('bad date or meal'); process.exit(1); }
  const logDir = path.join(root, 'log');
  const log = fs.readdirSync(logDir).filter(y => /^\d{4}$/.test(y)).flatMap(y => fs.readdirSync(path.join(logDir, y)).filter(f => f.endsWith('.json')).map(f => json(`log/${y}/${f}`)));
  const result = advise({ ...loadPlanner(planner), log, targets: json('targets.json'), profile, memory: json('memory.json'), date, slot });
  fs.writeFileSync(path.join(root, 'advice/candidates.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(`${date} ${slot}: ${result.days_logged} day(s) logged, ${log.some(d => d.date === date && d.items.length) ? 'left today' : 'nothing logged today, so the whole day is left:'} ${result.left_today.kcal} kcal and ${result.left_today.p} g protein`);
  for (const c of result.candidates.slice(0, 8)) console.log(`- ${c.name} (${c.food}): ${c.kcal} kcal, ${c.p} g protein. ${c.why.join('; ')}`);
}
