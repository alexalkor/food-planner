// Planner rules: portions, saved weeks, undo, suggestions, AI answers. Run: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const FILES = ['data/foods.js', 'data/plan.js', 'js/strings.js', 'js/names.js', 'js/core.js', 'js/advisor.js'];
function boot(saved = {}, files = FILES) {
  const store = new Map(Object.entries(saved).map(([k, v]) => [k, JSON.stringify(v)]));
  const ctx = { localStorage: { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)) }, btoa, atob, escape, unescape, console };
  vm.createContext(ctx);
  vm.runInContext(files.map(f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')).join('\n;\n'), ctx);
  const run = code => vm.runInContext(code, ctx);
  return { run, val: code => JSON.parse(run(`JSON.stringify(${code})`)), store };
}
const MON = 'mondayOf(new Date())';
// A week that is well off its targets, so these tests do not depend on what data/plan.js holds.
const POOR = JSON.stringify(Object.fromEntries(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d, i) => [d, {
  Morning: ['combo:combo_milk_oats', 'pear', 'blueberries@50g'], Afternoon: ['boiled_egg', 'boiled_egg', 'boiled_egg', 'cheese_toast'], Night: i === 4 ? ['shawarma', 'pizza'] : ['rice', 'fish', 'olive'],
}])));

test('every interface text has all four languages', () => {
  const { val } = boot();
  assert.deepEqual(val('Object.entries(STRINGS).filter(([k, v]) => v.length !== 4 || v.some(s => !s)).map(x => x[0])'), []);
  // the same {placeholders} in every language
  assert.deepEqual(val(`Object.entries(STRINGS).filter(([k, v]) => new Set(v.map(s => (s.match(/\\{\\w+\\}/g) || []).sort().join())).size > 1).map(x => x[0])`), []);
});

test('a name gets shorter without losing the dish', () => {
  const { val } = boot();
  const short = s => val(`shorterNames(${JSON.stringify(s)})`);
  assert.deepEqual(short('Omelette with beans, corn and bell pepper'), ['Omelette with beans, corn and bell pepper', 'Omelette with beans', 'Omelette']);
  assert.deepEqual(short('Tuna and potato salad with peas'), ['Tuna and potato salad with peas', 'Tuna and potato salad']);
  assert.deepEqual(short('Омлет с фасолью, кукурузой и перцем'), ['Омлет с фасолью, кукурузой и перцем', 'Омлет с фасолью', 'Омлет']);
  assert.deepEqual(short('Omlet z pieczarkami i mozzarellą, z tostem').slice(1), ['Omlet z pieczarkami i mozzarellą', 'Omlet z pieczarkami', 'Omlet']);
  assert.deepEqual(short('Chicken noodle soup'), ['Chicken noodle soup']);
});

test('every food and portion in the dishes and the plan exists', () => {
  const { val } = boot();
  assert.deepEqual(val('COMBOS.flatMap(c => [...c.items, ...(c.show || [])].filter(i => !foodIndex.get(i)).map(i => c.id + " " + i))'), []);
  assert.deepEqual(val('[PLAN.template, ...PLAN.previous].flatMap(w => Object.values(w).flatMap(d => Object.values(d).flat())).filter(i => !itemOf(i))'), []);
});

test('each day of the plan stays within 10% of its calories, and shawarma and pizza are never one meal', () => {
  const { val } = boot();
  assert.deepEqual(val(`DAYS.map(d => [d, Math.round(totals(dayIds(PLAN.template[d])).cal)]).filter(([, n]) => Math.abs(n / PLAN.targets.kcal - 1) > .1)`), []);
  assert.deepEqual(val(`DAYS.flatMap(d => SLOTS.map(s => PLAN.template[d][s].join())).filter(x => /shawarma/.test(x) && /pizza/.test(x))`), []);
});

test('portions scale and combos add up', () => {
  const { val } = boot();
  assert.equal(val(`itemOf('apple@half').cal`), 47);
  assert.equal(val(`Math.round(itemOf('combo:combo_milk_oats').cal)`), val(`Math.round(comboIndex.get('combo_milk_oats').items.reduce((a, i) => a + foodIndex.get(i).cal, 0))`));
  assert.equal(val(`itemOf('nope')`), null);
});

test('a week follows the published plan until it is changed, and undo brings it back', () => {
  const { run, val, store } = boot();
  assert.equal(val(`isOwn(${MON})`), false);
  run(`change(() => ownDays(${MON}).Monday.Night.push('kiwi'))`);
  assert.equal(val(`isOwn(${MON})`), true);
  assert.ok(val(`weekDays(${MON}).Monday.Night`).includes('kiwi'));
  assert.ok(store.get('food_weeks_v2').includes('kiwi'));
  run('undo()');
  assert.equal(val(`isOwn(${MON})`), false);
});

test('plans saved by the old planner are kept, untouched weeks follow the example', () => {
  const empty = Object.fromEntries(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => [d, { Morning: [], Afternoon: [], Night: [] }]));
  const mine = structuredClone(empty); mine.Friday.Night = ['pizza', 'custom_old_1'];
  const { val, store } = boot({ ifc_allweeks_v1: [mine, empty, empty, mine] });
  assert.deepEqual(val(`weekDays(${MON}).Friday.Night`), ['pizza', 'custom_old_1']);
  assert.equal(val(`isOwn(addDays(${MON}, 7))`), false);
  assert.equal(val(`isOwn(addDays(${MON}, 21))`), true);
  assert.ok(store.get('ifc_allweeks_v1'), 'the old entry stays');
});

test('broken or hostile saved data does not break the planner', () => {
  const { val } = boot({ food_weeks_v2: { '2026-12-21': { days: { Monday: { Morning: ['apple', 5, null, { a: 1 }] } } }, nonsense: 1, '2026-12-22': { days: {} } }, ifc_custom_foods_v1: [{ id: '<img>', name: 'x' }, { id: 'custom_a_1', name: 'Mine', cal: 'abc', p: -4 }, null] });
  assert.deepEqual(val('Object.keys(weeks)'), ['2026-12-21']);
  assert.deepEqual(val(`weeks['2026-12-21'].days.Monday.Morning`), ['apple']);
  assert.deepEqual(val('customFoods.map(f => [f.id, f.cal, f.p])'), [['custom_a_1', 0, 0]]);
});

test('suggestions bring a day closer to its targets and never name an unknown food', () => {
  const { val } = boot();
  for (const day of val('DAYS')) {
    const list = val(`suggestDay(${POOR}, '${day}', planTargets(), 3)`);
    assert.ok(list.length > 0, day);
    for (const c of list) {
      const [before, after] = val(`(() => { const d = clone(${POOR}), T = planTargets(), a = dayCost(dayIds(d.${day}), T); applyTo(d, ${JSON.stringify(c)}); return [a, dayCost(dayIds(d.${day}), T)]; })()`);
      assert.ok(after < before, `${day}: ${JSON.stringify(c)}`);
      assert.ok(val(`knownId('${c.id}')`));
    }
  }
  const [a, b] = val(`(() => { const d = clone(${POOR}), T = planTargets(), sum = () => DAYS.reduce((s, x) => s + dayCost(dayIds(d[x]), T), 0), a = sum(); for (const c of suggestWeek(d, T)) applyTo(d, c); return [a, sum()]; })()`);
  assert.ok(b < a * 0.6, `week ${a} -> ${b}`);
});

test('a day on target gets other dishes for the same meal, and stays on target', () => {
  const { val } = boot();
  const list = val(`dishIdeas(publishedDays('2026-12-21'), 'Tuesday', planTargets(), 6)`);
  assert.ok(list.length >= 3);
  for (const c of list) {
    assert.ok(val(`dishesFor('${c.slot}')`).includes(c.to));
    assert.deepEqual(val(`(() => { const d = clone(publishedDays('2026-12-21')); applyTo(d, ${JSON.stringify(c)}); return dayFindings(dayIds(d.Tuesday), planTargets()); })()`), []);
  }
});

test('only real proposals from the AI get through', () => {
  const { val } = boot();
  const raw = [
    { op: 'swap', day: 'Friday', meal: 'dinner', food: 'pizza', to: 'salmon', qty: 1 },
    { op: 'swap', day: 'Friday', meal: 'dinner', food: 'pizza', to: 'salmon', qty: 1 },
    { op: 'add', day: 'Friday', meal: 'dinner', food: 'dragon_steak', qty: 1 },
    { op: 'add', day: 'Someday', meal: 'dinner', food: 'apple', qty: 1 },
    { op: 'add', day: 'Friday', meal: 'dinner', food: 'apple', qty: 9999 },
    { op: 'remove', day: 'Monday', meal: 'breakfast', food: 'blueberries', qty: 3 },
    { op: 'delete_everything' }, 'x', null,
  ];
  assert.deepEqual(val(`checkProposals(${JSON.stringify(raw)}, ${POOR})`), [
    { op: 'swap', day: 'Friday', slot: 'Night', id: 'pizza', qty: 1, to: 'salmon' },
    { op: 'add', day: 'Friday', slot: 'Night', id: 'apple', qty: 6 },
    { op: 'remove', day: 'Monday', slot: 'Morning', id: 'blueberries@50g', qty: 1 },
  ]);
  assert.ok(val(`aiContext('2026-12-21', 'Monday', 'more fish?').length`) <= 12000);
});

test('a week survives the trip through a link, and a bad link is ignored', () => {
  const { val } = boot();
  assert.deepEqual(val(`weekFromHash('#' + weekToHash(publishedDays('2026-12-21')))`), val(`publishedDays('2026-12-21')`));
  assert.equal(val(`weekFromHash('#week=AAAAAAAAAAAA')`), null);
});

test('search ignores accents and finds the English name in any language', () => {
  const { run, val } = boot({ ifc_lang_v1: 0 });
  assert.equal(val(`searchFoods('skyr', 3).length > 0`), true);
  assert.ok(val(`searchFoods('poledwica', 5)`).includes('poledwica_sokolow'));
  run(`lang = 'pl'`);
  assert.ok(val(`searchFoods('banana', 5)`).includes('banana'));
});

test('saved meals nobody changed follow the new plan, own meals stay', () => {
  const { val } = boot();
  const [old, now, mon] = val(`[PLAN.previous[0], PLAN.template, ${MON}]`);
  assert.deepEqual(boot({ ifc_allweeks_v1: [old] }).val('weeks'), {}); // the old planner stored the untouched example
  assert.deepEqual(boot({ food_weeks_v2: { [mon]: { basis: '', days: old } } }).val('weeks'), {});
  const mine = JSON.parse(JSON.stringify(old)); mine.Monday.Morning = ['kiwi'];
  const got = boot({ food_weeks_v2: { [mon]: { basis: '', days: mine } } }).val(`weeks['${mon}'].days.Monday`);
  assert.deepEqual(got, { ...now.Monday, Morning: ['kiwi'] });
  const kept = boot({ food_weeks_v2: { [mon]: { basis: '9999-01-01', days: old } } }).val(`weeks['${mon}'].days.Monday`); // "Keep mine"
  assert.deepEqual(kept.Afternoon, old.Monday.Afternoon);
});

test('undo entries, changes that no longer fit, and a week that is back to the plan', () => {
  const { run, val } = boot();
  assert.equal(val(`change(() => ownDays(${MON}))`), null); // nothing changed: nothing to undo, still the published week
  assert.equal(val(`isOwn(${MON})`), false);
  run(`change(() => ownDays(${MON}).Monday.Night.push('kiwi'))`);
  run(`change(() => ownDays(${MON}).Monday.Night.pop())`);
  assert.equal(val(`isOwn(${MON})`), false);
  const list = `[{ op: 'remove', day: 'Monday', slot: 'Night', id: 'pizza', qty: 1 }, { op: 'add', day: 'Monday', slot: 'Night', id: 'apple', qty: 1 }]`;
  assert.deepEqual(val(`applyChanges(${MON}, ${list}).done.map(c => c.op)`), ['add']); // no pizza there to remove
  assert.equal(val(`(() => { const e = undoStack[undoStack.length - 1]; return undo() === e; })()`), true);
});

test('shop products can be searched, planned and shared, and stay out of the suggestions', () => {
  const { val, run } = boot({}, ['data/products.js', ...FILES]);
  const id = val(`storeFoods.find(f => f.stores.includes('Lidl') && f.cat === 'Dairy').id`);
  assert.ok(val('storeFoods.length') > 500);
  assert.ok(val(`searchFoods('skyr lidl', 12)`).every(x => x.startsWith('pl_')));
  const mixed = val(`searchFoods('banana', 12)`);
  assert.ok(mixed.some(x => x === 'banana') && mixed.length <= 12);
  run(`change(() => { ownDays(${MON}).Monday.Morning.push('${id}'); })`);
  assert.ok(val(`weekFromHash(weekToHash(weekDays(${MON})))`).Monday.Morning.includes(id));
  assert.equal(val(`itemOf('${id}@50g').cal`), val(`r1(foodIndex.get('${id}').cal * 50 / foodIndex.get('${id}').portion.g)`));
  assert.equal(val(`DAYS.some(d => suggestDay(weekDays(${MON}), d, planTargets(), 9).some(c => (c.op === 'add' && c.id.startsWith('pl_')) || (c.to || '').startsWith('pl_') && !c.id.startsWith('pl_')))`), false);
});
