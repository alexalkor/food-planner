---
name: verify
description: Use after changing the food planner, to prove it works before and after the merge.
---

# Verify a change as a user

Run `sh scripts/check.sh` first. Then:

1. `python3 -m http.server 8765`, open http://localhost:8765/ with the browser or Playwright.
2. Path: Today shows today's meals, open the planner, change one meal, reload (the change stays), export, open the guide, switch language.
3. Good: day totals within 10% of the target, no console errors, readable at 390 px. AI advice needs the server's PHP, so it does not work locally.
4. Show a screenshot. After a merge, open https://food.alkor.dev and repeat step 2 quickly.
