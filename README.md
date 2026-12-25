# food.alkor.dev: a chat-driven food advisor (the visual part)

[![check](https://github.com/alexalkor/food-planner/actions/workflows/check.yml/badge.svg)](https://github.com/alexalkor/food-planner/actions/workflows/check.yml)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Food data: CC BY 4.0](https://img.shields.io/badge/food%20data-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)

**Live:** https://food.alkor.dev · **Run your own AI food advisor:** https://food.alkor.dev/guide/

The visible half of an AI food advisor. I don't log meals in an app: I tell
Claude in chat ("lunch: 200 g chicken, 150 g rice, salad"), and Claude looks
up the nutrients, keeps my intake, weight and advice in a separate **private**
repo, and keeps this public site's weekly plan up to date. This repo is only
the visual part: the planner, the food database and the published plan.

Use it as a template for your own advisor: copy it, adapt the food list, and
follow [the guide](https://food.alkor.dev/guide/) to connect your own Claude
project and private data repo. Without Claude it still works as a normal
planner.

The planner runs entirely in the browser. A side menu holds the views and the
food list; the main screen shows one day as a plate with its three meals, small
suggestions you apply with one click, and the whole week below. One field does
both jobs: type a food to add it, or type a question and press **Ask AI**.
English, Polish, Russian and Ukrainian; dark and light.

The page opens on a published example week (`data/plan.js`). Your own edits
stay in your browser (localStorage). Nothing is sent anywhere unless you press
an Ask AI button, which sends your question, the last few messages and the plan
on screen.

## Features

- 284 foods (generic and Polish branded products) with per-portion values and
  common portion sizes; some foods also list fiber, sugar, salt and key
  vitamins and minerals.
- Suggestions for each day and "Balance this week", worked out in the browser
  from the plan targets. No AI needed, nothing sent.
- Ask AI: answers come with proposed changes to the plan. Each one is checked
  against the food list, shows its effect, waits for your click and can be undone.
- The selected day on top, the other days as cards below it: drag any food from the menu,
  the search or another day into any meal, or click it to change it. The whole week
  as a table opens from one row.
- 29 whole dishes made of basic foods, offered as swaps and ideas for each meal;
  open one into its ingredients to change it.
- Tick meals as eaten, change portions, copy meals, days and weeks, plan four
  weeks, add your own foods.
- Shopping list, share link, `.txt`, Word, PDF (text), PDF (cards), and "Copy
  for my AI advisor", which hands your week to your own Claude.
- Keyboard: `/` or Ctrl+K for the search field, Ctrl+Z to undo.
- No build step, no framework, no tracking, no cookies.

## Two advisors, two memories

| | On the site | Your own ([guide](https://food.alkor.dev/guide/)) |
|---|---|---|
| Knows | the plan on screen and the food list | what you ate, likes, dislikes, targets, weight |
| Remembers | nothing after you close the chat | everything you tell it, in your private repo |
| Runs on | your browser, plus Gemini for Ask AI | Claude with a private GitHub repo |

## Project structure

| Path | What it is |
|---|---|
| `index.html`, `css/app.css` | The page and its look. |
| `js/boot.js`, `js/start.js` | Theme and stylesheet first, then the data files and the app in order. |
| `js/core.js` | Foods, portions, weeks, saving, undo, sharing. No page code. |
| `js/advisor.js` | Suggestions from the numbers, and the checks on what the AI proposes. |
| `js/app.js`, `js/export.js` | The interface, and the shopping list and exports. |
| `js/strings.js`, `js/names.js` | All texts in 4 languages, and food names. |
| `data/foods.js` | Food database: foods, meal tags and combos (plain JSON in a JS file). |
| `data/products.js` | 3,000 packaged products from Polish shops, loaded after the page. Made by `scripts/build-products.mjs`. |
| `data/plan.js` | The published weekly plan and plan targets. |
| `api/gemini.php`, `api/ratelimit.php` | Gemini proxy (PHP 7.4+ with curl). |
| `api/config.example.php` | Shape of the server-only config. The real one is never committed. |
| `guide/` | "Build your own advisor" page and empty starter files. |
| `vendor/` | jsPDF 4.2.1, html2canvas 1.4.1 and the Onest font, unmodified, with their licenses. |
| `scripts/check.mjs`, `tests/` | Data, privacy and security check, and planner tests. Both run in CI. |

## Make it yours

This repo is a GitHub template: press **Use this template** to get your own
copy with a clean history. The 284 foods in `data/foods.js` are a starting
set you keep: rename or translate them for your country, add your local
products, remove what you never eat. Keep each `id` unique and add new ids
to `MEAL_TAGS`, then run `node scripts/check.mjs`. Replace `data/plan.js`
with your own week and targets. For the private side (what you actually ate,
weight, advice) follow [the guide](https://food.alkor.dev/guide/).

## Run it locally

You need PHP (for the optional Gemini proxy) or any static web server.

```
git clone https://github.com/alexalkor/food-planner.git
cd food-planner
php -S localhost:8080        # then open http://localhost:8080
```

The planner works without the proxy; only Ask AI needs it. To use
them, copy `api/config.example.php` to `../food-private/config.php` (one level
above the web root), put in your own Gemini API key and set `ALLOWED_ORIGIN`
to your site's address (for local testing, `http://localhost:8080`).

Check your changes (Node 18+, no packages to install):

```
node scripts/check.mjs
node --test tests/*.test.mjs
```

## Security and privacy design

- **No secrets in the repo.** The real config sits outside the web root and is
  git-ignored. The web server also refuses to serve `config.php`, notes files
  and git metadata.
- **Gemini proxy limits:** 30 requests per visitor per hour, keyed on a keyed
  hash of the connecting address (a client-sent `X-Forwarded-For` can't reset
  it), plus a site-wide daily cap. If the counters can't be stored, the proxy
  refuses requests (fails closed). Input length is capped, and Origin/Referer
  must match the site exactly.
- **AI answers are data, not commands.** The proxy passes on known fields only;
  the page drops any change with an unknown food, day or meal, shows text as
  text (never as HTML) and applies nothing without a click.
- **Content-Security-Policy:** scripts only from this site (`script-src 'self'`,
  no inline code, no CDN), API calls only to this site, no plugins, no `<base>`
  or form targets.
- **Public plan, private life:** what was actually eaten, weight and profile
  are kept in a separate private repo and never touch this one.
  `scripts/check.mjs` fails on personal-looking files or fields, inline
  scripts, scripts from other sites, a missing CSP, key- or token-shaped
  strings and email addresses.

Found a problem? See [SECURITY.md](SECURITY.md).

## FAQ

**Is this medical advice?**
No. Values are estimates for meal planning. For anything clinical, ask a
doctor or dietitian.

**Where do the nutrition values come from?**
Generic foods use typical values from USDA FoodData Central (public domain).
Branded Polish products use the values printed on the manufacturer's label,
read from Frisco.pl product listings in October 2026. Only names and numbers
are kept: no photos, descriptions or prices. Packaging changes, so check the
label you actually buy.

Shop products (`data/products.js`) are label values from the open database
[Open Food Facts](https://world.openfoodfacts.org), export of 23 December 2026.
Volunteers enter them, so a value can be old or wrong. A product is taken only
when its calories match its protein, carbs and fat. The shop names come from the
same database and from the chains' own brands, not from the shops' websites, and
most products are sold in more shops than the ones named.

**Can I use the food list in my own app or AI agent?**
Yes. `data/foods.js` is CC BY 4.0: use it freely with credit to
"food.alkor.dev food database". Each value in it is plain JSON.

**Is my plan stored on your server?**
No. The planner keeps your edits in your own browser. The only data that
leaves it is what you send with an Ask AI button, which goes to Google Gemini
through the proxy; don't type personal details there.

**How do I run my own AI food advisor with Claude?**
Follow the guide at https://food.alkor.dev/guide/. It uses a private repo
for your data, so nothing personal ends up on a public site.

**A value is wrong, or a food is missing.**
Open an issue with the label values (per 100 g or per portion) and where they
came from, or send a pull request; see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code: [MIT](LICENSE). Food database `data/foods.js`:
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), credit
"food.alkor.dev food database". Shop products `data/products.js`:
[ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), from Open Food Facts. `vendor/`: the libraries' own MIT licenses, and the SIL Open Font License for Onest.
