# Contributing

Thanks for helping. Corrections to the food data are the most useful
contribution.

## Fixing or adding a food

1. Edit `data/foods.js`. Each food is one line of JSON in `BUILTIN_FOODS`:
   `id` (unique, lowercase with underscores), `name`, `emoji`, `cat`, and
   `cal`, `p`, `c`, `f` for the default portion, plus `portions` with grams.
2. Add the id to `MEAL_TAGS` (Breakfast, Lunch, Dinner, Snack).
3. Optional extra nutrients go in `n` (see the comment at the top of the file),
   with `src` saying where the numbers came from.
4. Use public sources only: the product label, USDA FoodData Central or Open
   Food Facts. Don't copy shop photos, descriptions or prices.
5. Run `node scripts/check.mjs` (Node 18+), which must print `ok`, and
   `node --test tests/*.test.mjs`.

In the pull request, say where the values came from.

## Shop products

`data/products.js` is made by `scripts/build-products.mjs` (how to run it is at the
top of the script), so don't edit it by hand: correct a wrong label value in Open
Food Facts and it arrives with the next build. Food and drinks only, 3,000 at most,
so the page stays fast. After a build, set the new date in `js/start.js` too.
Don't copy products from a shop's website.

## Rules for names, pictures and the plan

**Names**
- A name on a week card takes one line. `shorterNames()` drops the last part
  until it fits ("Omelette with beans, corn and bell pepper" becomes "Omelette
  with beans"), so a dish name starts with what the dish is.
- The full name stays in the tooltip, in the day on top and in the table.
- Every food and dish has its name in all 4 languages (`js/names.js`), and the
  same word for the same food everywhere.

**Pictures (emojis)**
- The second line of a card is one row of pictures, evenly spaced, starting
  under the dot. It never wraps.
- The picture shows the food itself. When no emoji exists for it, use a circle in
  its color (beet 🟣, radish 🔴), not a similar-looking food. Emoji 14 or older only.
- A dish shows a picture of every food in its name. When `items` holds more than
  the name says, list the ones to show in `show`. A soup starts with 🍲
  (`emoji`).
- Order: the main dish first (chicken, rice, soup), then the other foods by
  calories. When a row is too long, the plus goes first, then the smallest foods
  hide behind "+2", which names them and opens the day. The main dish is never
  hidden. `fitNames()` in `js/app.js` does this.

**Calories**
- Values are for the default portion and come from a public source. Check the
  value per 100 g too: a wrong portion looks right in every other way.
- Calories match the macros (4 kcal per g of protein and carbs, 9 per g of fat)
  within 12% or 15 kcal. Only alcoholic drinks may be higher.

**The published plan** (`data/plan.js`)
- Simple, classic dishes: a main food with a side, or a soup with bread. No
  complicated bowls at lunch. Vary the days.
- Foods that are each a whole meal do not share one: never shawarma and pizza
  together.
- Each day stays within 10% of the calorie target.
- Before changing `template`, copy the old one to the end of `previous`, then
  raise `updated` (`2026-12-23`, then `2026-12-23.2`). Weeks nobody edited then
  follow the new plan by themselves.

## Code changes

- Plain HTML, CSS and JavaScript; no build step.
- No inline `<script>` and no scripts from other sites (the CSP blocks them).
  New third-party code goes into `vendor/`, unmodified, with its license.
- Never commit keys, tokens, email addresses, server paths or personal data.
  The check script and CI look for these.
- Names and pictures follow the rules above; `check.mjs` and the tests look at
  most of them.
- Test in a browser: the planner, the Today card, the exports and the guide
  should work with no console errors.

## License

By contributing you agree that code is licensed under MIT and food data
under CC BY 4.0, as described in [LICENSE](LICENSE).
