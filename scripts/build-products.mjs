#!/usr/bin/env node
// Builds data/products.js: packaged products sold in Poland, with the values printed on their labels.
// Source: the daily export of Open Food Facts (open data, ODbL). No shop site is read.
//   curl -s https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/en.openfoodfacts.org.products.csv.gz | gunzip | node scripts/build-products.mjs 2026-12-23
// The date is the day of the export. Takes about ten minutes; nothing big is kept on disk.
import fs from 'node:fs';
import readline from 'node:readline';

const date = process.argv[2];
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) { console.error('Usage: ... | node scripts/build-products.mjs YYYY-MM-DD (the day of the export)'); process.exit(1); }

/* What a product is: food group, picture, usual portion in grams (or ml), lowest and highest kcal per 100 g that make sense,
   its categories in Open Food Facts, and the words for it in a Polish name. The first match wins: the start of the name
   ("Tortilla" in "Tortilla ze szpinakiem"), then the categories, then the whole name. No match, or odd calories: left out. */
const KINDS = [
  ['Meals', '🍕', 175, 150, 330, 'pizzas|frozen-pizzas|pizzas-pies-and-quiches', /\bpizz/i],
  ['Meals', '🥟', 200, 90, 290, 'pierogi|dumplings|stuffed-pastas|gnocchi', /pierogi|pierożki|uszka|pyzy|kopytka|kluski|knedle|tortellini|ravioli|pielmieni|gnocchi/i],
  ['Meals', '🍜', 65, 280, 480, 'instant-noodles|instant-noodle-soups', /zupk[ai]/i],
  ['Meals', '🍲', 300, 15, 120, 'soups|canned-soups', /\bzup[ay]|barszcz|żurek|rosół|krupnik|flaki|flaczki|krem z (dyni|pomidor|brokuł)/i],
  ['Meals', '🥪', 150, 150, 340, 'sandwiches', /kanapka|zapiekanka/i],
  ['Meals', '🍔', 200, 150, 320, 'burgers|hamburgers', /^(?!.*(bułk|buns|rolls|sauce|sos)).*burger/i],
  ['Meals', '🌯', 180, 130, 300, 'wraps', /^(wrap|burrito|kebab)/i],
  ['Snacks', '🥔', 30, 380, 600, 'crisps|potato-crisps|chips|corn-chips|salty-snacks-made-from-potato', /chipsy|\bchips|chrupki|nachos/i],
  ['Protein', '🌱', 100, 60, 340, 'meat-analogues|meat-alternatives|tofu|tempeh|vegetarian-patties|vegan-sausages|vegetarian-sausages', /^(?!.*(deser|jaglank|napój)).*(tofu|tempeh|roślinn|wegańsk|bezmięsn|falafel)/i],
  ['Snacks', '🍦', 100, 60, 400, 'ice-creams|ice-creams-and-sorbets|ice-cream-tubs|sorbets', /\blody\b|\blód\b|sorbet/i],
  ['Snacks', '💪', 50, 280, 560, 'protein-bars|bodybuilding-bars', /baton (proteinowy|białkowy|wysokobiałkowy)|protein bar/i],
  ['Snacks', '🍫', 30, 380, 640, 'chocolates|filled-chocolates|milk-chocolates|dark-chocolates|bonbons|chocolate-candies|candy-chocolate-bars|bars|cereal-bars', /czekolada\b|baton|praliny|ptasie mleczko|trufle/i],
  ['Snacks', '🍬', 25, 180, 480, 'candies|gummi-candies|marshmallows|caramels', /cukierki|żelki|landrynki|krówk|lizak/i],
  ['Snacks', '🍪', 30, 330, 580, 'biscuits|wafers|cookies|gingerbreads|chocolate-biscuits|filled-biscuits|stuffed-wafers', /ciastk|herbatnik|wafelk|wafle\b(?! (ryż|kuk|wielo|psz|orki))|pierniki|biszkop/i],
  ['Grains', '🍘', 10, 330, 420, 'puffed-cereal-cakes|puffed-rice-cakes|crispbreads', /wafle (ryż|kuk|wielo|psz|orki)|pieczywo chrupkie/i],
  ['Snacks', '🥮', 60, 200, 520, 'cakes|pastries|croissants|brioches|viennoiseries', /ciasto|babka|rogal|drożdżówk|pączek|pączki|sernik|makowiec|szarlotka|croissant/i],
  ['Snacks', '🍿', 30, 340, 560, 'popcorn', /popcorn/i],
  ['Snacks', '🥨', 30, 340, 540, 'pretzels|crackers|crackers-appetizers|breadsticks', /paluszki (?!ryb|krab|sur)|precle|precelki|krakersy|grissini/i],
  ['Snacks', '🥜', 30, 430, 760, 'nuts|peanuts|almonds|cashew-nuts|walnuts|pistachios|hazelnuts|mixed-nuts', /orzechy|orzeszki|migdały|nerkowce|pistacje/i],
  ['Fruits', '🍇', 30, 200, 390, 'dried-fruits|raisins|dried-apricots|dates|prunes', /rodzynki|suszon[ae] (śliwk|żurawin|morel|daktyl)|(śliwki|morele|daktyle|żurawina|figi) suszon|daktyle/i],
  ['Condiments', '🥜', 20, 480, 700, 'peanut-butters|nut-butters|oilseed-purees|legume-butters', /masło orzechowe|krem orzechowy|pasta z orzech/i],
  ['Snacks', '🌻', 30, 430, 680, 'sunflower-seeds|pumpkin-seeds|chia-seeds|flax-seeds|sesame-seeds', /pestki|słonecznik|nasiona|siemię/i],
  ['Condiments', '🍓', 20, 60, 290, 'jams|fruit-jams|marmalades', /dżem|konfitur|powidła|marmolad/i],
  ['Condiments', '🍯', 20, 290, 345, 'honeys', /\bmiód\b/i],
  ['Condiments', '🍫', 20, 380, 640, 'cocoa-and-hazelnuts-spreads|chocolate-spreads', /krem (czekoladowy|kakaowy|orzechowo)|nutella/i],
  ['Drinks', '🌾', 250, 10, 75, 'plant-based-milk-alternatives|oat-based-drinks|milk-substitutes', /napój (roślinny|owsiany|migdałowy|sojowy|kokosowy|ryżowy)|mleko (owsiane|sojowe|migdałowe)/i],
  ['Dairy', '🥣', 150, 45, 130, 'skyrs', /\bskyr/i],
  ['Dairy', '🥛', 250, 25, 110, 'kefir|buttermilks|soured-milks|yogurt-drinks|fermented-milk-drinks', /kefir|maślanka|jogurt pitny|zsiadłe|ayran/i],
  ['Dairy', '🥣', 150, 35, 200, 'yogurts|fruit-yogurts|plain-yogurts|greek-style-yogurts', /jogurt|serek (homogenizowany|waniliowy)/i],
  ['Dairy', '🍮', 125, 60, 260, 'puddings|dairy-desserts', /budyń|pudding|deser\b/i],
  ['Dairy', '🧀', 100, 60, 260, 'cottage-cheeses|quarks', /twaróg|serek wiejski|twarożek/i],
  ['Dairy', '🧀', 30, 150, 470, 'cheeses|cow-cheeses|cream-cheeses|gouda|mozzarella|uncooked-pressed-cheeses|semi-hard-cheeses|italian-cheeses|processed-cheeses', /\bser(ek|y)?\b(?!nik)|gouda|mozzarella|camembert|parmezan|\bfeta\b|mascarpone|burrata|halloumi|oscypek/i],
  ['Dairy', '🧈', 10, 300, 780, 'butters|margarines|dairy-spreads', /\bmasło (?!orzech|klar)|\bmasło$|margaryna|miks tłuszczowy/i],
  ['Dairy', '🥛', 30, 90, 380, 'creams|sour-creams|smetana', /^(bita |kwaśna )?[śs]mietan/i],
  ['Dairy', '🥛', 250, 30, 110, 'milks|homogenized-milks|uht-milks|semi-skimmed-milks|whole-milks|flavoured-milks', /\bmleko\b/i],
  ['Protein', '🥚', 60, 120, 165, 'chicken-eggs|eggs|fresh-eggs', /\bjaj(a|ka)\b/i],
  ['Protein', '🐟', 100, 60, 330, 'fishes|fatty-fishes|canned-fishes|salmons|smoked-salmons|tunas|herring|smoked-fishes|fish-fillets|mackerels', /łosoś|tuńczyk|śled|makrel|dorsz|mintaj|filety? z ryb|szprot|sardynk|pstrąg|paluszki rybne|miruna/i],
  ['Protein', '🦐', 100, 40, 200, 'shrimps|crustaceans', /krewetk/i],
  ['Protein', '🌭', 100, 120, 560, 'sausages|kabanos|frankfurter-sausages|poultry-sausages|pork-sausages|cured-sausages', /parówk|kiełbas|kabanos|frankfurter|frankfurterki/i],
  ['Protein', '🥓', 30, 70, 480, 'hams|bacon|salami|prepared-pork-meats', /szynk|boczek|salami|polędwic|pasztet|baleron|chorizo/i],
  ['Protein', '🍗', 150, 80, 290, 'chickens|poultries|turkeys|chicken-and-its-products', /kurczak|indyk|skrzydełka|nugget/i],
  ['Protein', '🥩', 150, 90, 330, 'pork|beef|meats', /wieprzow|wołow|mięso|karkówk|schab|żeberk|kotlet|klopsik/i],
  ['Vegetables', '🫒', 30, 80, 320, 'olives|green-olives|black-olives', /\boliwki/i],
  ['Condiments', '🫙', 10, 750, 902, 'vegetable-oils|olive-oils', /\bolej\b|\boliwa\b/i],
  ['Condiments', '🍅', 20, 25, 190, 'ketchup|tomato-ketchup', /ketchup/i],
  ['Condiments', '🥚', 20, 200, 760, 'mayonnaises', /majonez/i],
  ['Condiments', '🫘', 50, 130, 420, 'hummus', /hummus/i],
  ['Vegetables', '🍅', 100, 12, 120, 'canned-tomatoes|canned-tomato-products|tomato-purees|tomatoes', /passata|pomidor(y|ki)|przecier pomidor|koncentrat pomidor/i],
  ['Condiments', '🥫', 30, 20, 560, 'sauces|tomato-sauces|dips|mustards|pestos|dressings', /\bsos\b|musztard|pesto|ajvar|\bdip\b/i],
  ['Grains', '🥣', 50, 320, 510, 'breakfast-cereals|mueslis|granolas|flakes|cereal-flakes|rolled-oats|porridge', /płatki|musli|granola|owsianka|otręby/i],
  ['Meals', '🥗', 150, 20, 330, 'prepared-salads', /sałatka|surówka|coleslaw/i],
  ['Grains', '🍞', 35, 180, 440, 'breads|toasts|white-breads|wheat-breads|flatbreads|special-breads|tortillas', /chleb|bułk|bułeczk|bagietk|tortill|\btost|\bpita\b|ciabatta/i],
  ['Meals', '🍝', 300, 70, 240, 'pasta-dishes', /spaghetti|makaron|penne|lasagne|carbonara|bolognese/i],
  ['Grains', '🍝', 80, 300, 400, 'pastas|dry-pastas|noodles|cereal-pastas|durum-wheat-pasta', /makaron|spaghetti|penne|fusilli|nudle|świderki/i],
  ['Grains', '🍚', 60, 320, 380, 'rices|white-rices|long-grain-rices|brown-rices', /\bryż\b/i],
  ['Grains', '🌾', 60, 300, 400, 'groats|cereal-grains|flours|cereal-flours|couscous|bulgur|quinoa|semolinas', /\bkasza|mąka|kuskus|bulgur|quinoa|komosa/i],
  ['Meals', '🍲', 300, 40, 280, 'meals|meals-with-meat|meals-with-chicken|meals-with-poultry|prepared-meals', /gulasz|bigos|gołąbki|leczo|risotto|curry|pad thai|krokiet|placki|naleśnik/i],
  ['Vegetables', '🥒', 80, 4, 60, 'pickled-cucumbers|cucumbers', /ogórki/i],
  ['Vegetables', '🥬', 80, 8, 60, 'sauerkrauts|cabbages', /kapusta/i],
  ['Vegetables', '🌽', 80, 50, 120, 'canned-sweet-corn|sweet-corn', /kukurydza/i],
  ['Vegetables', '🫘', 100, 40, 380, 'canned-legumes|pulses|beans|red-beans|white-beans|lentils|chickpeas', /fasol|ciecierzyc|soczewic|groch/i],
  ['Vegetables', '🟢', 100, 40, 110, 'canned-green-peas|green-peas', /groszek/i],
  ['Vegetables', '🍟', 150, 90, 330, 'french-fries|frozen-fries', /frytki/i],
  ['Vegetables', '🥦', 150, 8, 110, 'frozen-vegetables|mixed-vegetables|broccoli', /mieszanka warzyw|warzywa|brokuł/i],
  ['Vegetables', '🥬', 80, 8, 60, 'spinachs|salads|lettuces|leaf-vegetables', /szpinak|sałat|rukola|roszponka|mix sałat/i],
  ['Vegetables', '🥕', 100, 15, 60, 'carrots', /^marchew(ka)?( mini| mrożona| kostka|$)/i],
  ['Drinks', '🧃', 250, 8, 75, 'fruit-juices|juices-and-nectars|apple-juices|orange-juices|multifruit-juices|vegetable-juices|fruit-nectars|smoothies', /\bsok\b|nektar|smoothie/i],
  ['Drinks', '🍵', 250, 0, 45, 'iced-teas|tea-based-beverages', /ice tea|herbata mroż|kombucha/i],
  ['Drinks', '☕', 200, 10, 90, 'coffee-drinks|iced-coffees|coffee-milks', /kawa mroż|latte|cappuccino|macchiato/i],
  ['Drinks', '🥤', 250, 0, 70, 'sodas|colas|soft-drinks|flavoured-soft-drinks|energy-drinks|carbonated-drinks|flavoured-waters|diet-sodas', /napój|lemoniada|\bcola\b|energy|izoton|oranżada/i],
  ['Fruits', '🍎', 125, 35, 110, 'apple-compotes|fruit-purees|apple-purees', /mus (owocowy|jabłk)|\bmus\b/i],
  ['Fruits', '🫐', 100, 25, 80, 'blueberries', /^(borówk[ai]|jagody)( [aś]|$)/i], ['Fruits', '🍓', 100, 20, 60, 'strawberries', /^truskawki/i], ['Fruits', '🍍', 100, 40, 95, 'canned-pineapples|pineapples', /^ananas( plastry| kawałki|$)/i], ['Fruits', '🍑', 100, 30, 95, 'canned-peaches|peaches', /^brzoskwinie/i],
].map(k => ({ cat: k[0], emoji: k[1], grams: k[2], min: k[3], max: k[4], tags: new Set(k[5].split('|').map(x => 'en:' + x)), word: k[6] }));
/* The kind of a product, or -1. Same words with other calories (dry pasta, a pasta dish) lead to different kinds. */
function kindOf(name, tags, cal) {
  const list = tags.split(','), head = name.replace(/\(.*/, '').split(/ (?:z|ze|w|we|i|o smaku|smak|na|do|dla|bez|&|\+) /i)[0];
  const ways = [k => k.word.test(head), k => list.some(x => k.tags.has(x)), k => k.word.test(name)];
  for (const way of ways) { if (!KINDS.some(way)) continue; return KINDS.findIndex(k => way(k) && cal >= k.min && cal <= k.max); }
  return -1;
}
const SKIP = /supplement|protein-powder|non-food|paints|cleaning|paper|cosmetic|pet-food|cat-food|dog-food|baby|infant|alcoholic-beverages|beers|wines|spirits|spices|herbs|sweeteners|syrups|additives|salts|instant-beverages|instant-coffees|coffee-capsules|dessert-mixes|cooking-helpers|broths|beverage-preparations|yeast|pet-|dried-meals/;
const SKIP_WORD = /karma|suplement|odżywka|witamin[ay] [a-z]\b|kaps|przyprawa|bulion|kostka rosołowa|piwo|wino|wódka|\btest\b|szampon|mydło|płyn|izolat|whey|creatine|kreatyna|proszek|cukier wanil|drożdże|huile|aceite|concentrate|f\*+\w*king|\b(aux?|avec|mit|und|con|och|med)\b|[äöüßåøæčšžěůřăţșđ]/i;

/* Only for cooking: left out, the basic foods have them. */
const NOT_EATEN_ALONE = /\bolej\b|\boliwa\b|\boil\b|m[ąa]ka\b|\bflour|skrobia|koncentrat|do pieczenia|do smażenia|proszek|instant/i;
/* Shops: from the "stores" field, and from brands that one chain owns (each one was seen with that chain in the same data). */
const STORES = [
  ['Biedronka', /biedronka/i, 'biedronka|kraina wędlin|marinero|vital fresh|vitanella|fruvita|go vege|govege|go active|delikate|gustobello|asia flavours|kraina mięs|mleczna dolina|mroźna kraina|światowid|marletto|plony natury|bakador|bakad\'or|bonitki|nasza spiżarnia|riviva|madero|culineo|magnetic|donatello|yeemy|go bio|gobio|czas na grill|dania express|swojska chata'],
  ['Lidl', /lidl/i, 'lidl|pilos|pikok|chef select|crownfield|solevita|vemondo|freshona|kania|snack day|nautica|belbake|tastino|milbona|italiamo|kuchnia lidla|alesto'],
  ['Auchan', /auchan/i, 'auchan'],
  ['Carrefour', /carrefour/i, 'carrefour|carrefour bio|carrefour classic|carrefour extra|carrefour sensation'],
  ['Kaufland', /kaufland/i, 'kaufland|k-classic|k-take it veggie|kaufland classic|k-bio|k-favourites'],
  ['Żabka', /[żz]abka/i, 'żabka|tomcio paluch|szamamm|dobra karma'],
  ['Dino', /\bdino\b/i, 'dino'], ['Netto', /\bnetto\b/i, 'netto'], ['Aldi', /\baldi\b/i, 'aldi'],
  ['Intermarché', /intermarch/i, 'intermarché'], ['Lewiatan', /lewiatan/i, 'lewiatan'], ['Stokrotka', /stokrotka/i, 'stokrotka'], ['Frisco', /frisco/i, 'frisco|frisco fresh'], ['Lisek', /lisek/i, 'lisek'],
].map(([name, seen, own]) => ({ name, seen, own: new Set(own.split('|')) }));

const num = v => (v === '' || v === undefined || !Number.isFinite(Number(v)) || Number(v) < 0 ? null : Number(v));
const r1 = n => Math.round(n * 10) / 10;
const fold = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, ' ').trim();
function cleanName(name, brand) {
  let s = name.replace(/&quot;/g, '"').replace(/&lt;|&gt;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/[|\\`$<>@\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
  if (s.includes(' / ')) s = s.split(' / ')[0];
  if (brand && fold(s).startsWith(fold(brand) + ' ') && fold(brand).split(' ').length === brand.split(/\s+/).length) s = s.split(' ').slice(brand.split(/\s+/).length).join(' ');
  s = s.replace(/[,\s-]*\b\d+([.,]\d+)?\s*(g|kg|ml|l)\b\.?/gi, '').replace(/^[\s,.\-–:]+|[\s,.\-–:]+$/g, '');
  if (s === s.toUpperCase()) s = s.toLowerCase();
  return s && s[0].toUpperCase() + s.slice(1);
}

const lines = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let ix = null;
const out = new Map(), count = {};
for await (const line of lines) {
  const c = line.split('\t');
  if (!ix) { ix = Object.fromEntries(c.map((n, i) => [n, i])); continue; }
  const get = k => c[ix[k]] || '';
  const countries = get('countries_tags');
  if (!countries.includes('en:poland')) continue;
  const code = get('code'), brands = get('brands').split(',').map(s => s.trim()).filter(Boolean), tags = get('categories_tags');
  const stores = STORES.map((s, i) => (s.seen.test(get('stores')) || brands.some(b => s.own.has(b.toLowerCase())) ? i : -1)).filter(i => i >= 0);
  if (!/^\d{8,14}$/.test(code) || !(code.startsWith('590') || countries === 'en:poland')) continue;
  const brand = (brands[0] || '').replace(/[|\\`$<>@]/g, '').slice(0, 28), name = cleanName(get('product_name'), brand);
  if (!brand || name.length < 3 || name.length > 60 || /[^\p{Script=Latin}\p{N}\p{P}\p{S}\s]/u.test(name + brand)) continue;
  if (SKIP.test(tags) || SKIP_WORD.test(name)) continue;
  const [cal, p, carb, f] = ['energy-kcal_100g', 'proteins_100g', 'carbohydrates_100g', 'fat_100g'].map(k => num(get(k)));
  if ([cal, p, carb, f].includes(null) || p + carb + f > 101) continue;
  const kind = kindOf(name, tags, cal);
  if (kind < 0 || KINDS[kind].emoji === '🫙' || NOT_EATEN_ALONE.test(name)) continue;
  const fiber = num(get('fiber_100g'));
  // the label must agree with itself: 4 kcal per g of protein and carbs, 9 per g of fat, 2 per g of fiber
  if (Math.abs(cal - (4 * p + 4 * carb + 9 * f + 2 * (fiber || 0))) > Math.max(12, cal * 0.1)) continue;
  const serving = num(get('serving_quantity')), portion = serving && serving >= 5 && serving <= 500 && serving !== 100 ? Math.round(serving) : KINDS[kind].grams;
  const row = [code, name, brand, kind, stores.map(i => i.toString(36)).join(''), Math.round(cal), r1(p), r1(carb), r1(f), fiber === null || fiber > 60 ? '' : r1(fiber), portion === KINDS[kind].grams ? '' : portion];
  const key = fold(brand + ' ' + name), had = out.get(key), score = num(get('unique_scans_n')) || 0;
  if (had && had.score >= score) { for (const s of row[4]) if (!had.row[4].includes(s)) had.row[4] += s; continue; }
  out.set(key, { row, score });
}
// The food range of a big supermarket, but only 3,000 products, so the page stays fast (about 200 KB). For comparison:
// Biedronka's online shop lists 1,070 foods and drinks (23 Dec 2026).
// The same label twice from one brand counts once, and one plain name ("Jaja L", "Mleko 3,2%") is kept for three brands at most.
// Places go by food group, then evenly to the kinds in it, the most looked-up products first (one with a known shop counts for more).
const PLACES = { Dairy: 620, Protein: 560, Meals: 420, Snacks: 420, Grains: 400, Vegetables: 200, Drinks: 200, Condiments: 140, Fruits: 40 };
function distinct() {
  const labels = new Set(), names = {};
  return ({ row }) => {
    const label = [fold(row[2]), row[3], ...row.slice(5, 9)].join('|'), name = row[3] + '|' + fold(row[1]).split(' ').sort().join(' ');
    if (labels.has(label) || names[name] >= 3) return false;
    labels.add(label); names[name] = (names[name] || 0) + 1;
    return true;
  };
}
const worth = x => x.score + (x.row[4] ? 4 : 0), found = [...out.values()].sort((a, b) => worth(b) - worth(a) || a.row[1].localeCompare(b.row[1], 'pl')).filter(distinct()), chosen = new Set();
for (const [cat, places] of Object.entries(PLACES)) {
  const kinds = KINDS.map((k, i) => (k.cat === cat ? found.filter(x => x.row[3] === i) : [])).filter(k => k.length);
  for (let n = 0, left = places; left > 0 && kinds.some(k => k[n]); n++) for (const k of kinds) if (k[n] && left > 0) { chosen.add(k[n]); left--; }
}
const list = found.filter(x => chosen.has(x));
for (const { row } of list) for (const s of row[4]) count[STORES[parseInt(s, 36)].name] = (count[STORES[parseInt(s, 36)].name] || 0) + 1;
fs.writeFileSync(new URL('../data/products.js', import.meta.url), `// Packaged products sold in Poland, with the values printed on their labels. Made by scripts/build-products.mjs, not by hand.
// Contains information from Open Food Facts (https://world.openfoodfacts.org), which is made available here under the
// Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/. This file is under the same license.
// One product a line: barcode|name|brand|kind|shops|kcal|protein|carbs|fat|fiber per 100 g or ml|usual portion if not the kind's
const PRODUCTS = {
date: ${JSON.stringify(date)},
kinds: ${JSON.stringify(KINDS.map(k => [k.cat, k.emoji, k.grams]))},
stores: ${JSON.stringify(STORES.map(s => s.name))},
rows: \`${list.map(x => x.row.join('|')).join('\n')}\`
};
`);
console.log(`${list.length} products chosen of ${found.length}`, count);
