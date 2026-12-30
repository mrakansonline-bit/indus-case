# The Smuggler's Lost Manifest

A classroom mystery escape room for 7th and 8th grade social studies. Students take the 3D tour of Mohenjo-daro and Dholavira, open nine chests with codes found only in the tour, and decide which rival guide is telling the truth. The honest guide's witnesses clear 1 or 2 suspects, places or crimes, which students cross off their digital detective sheet, Clue style, until one WHO, one WHERE and one WHAT are left.

Each class code (for example PERIOD-1, PERIOD-2) is its own version of the crime: a different envelope, a different honest guide at each chest, and different cards cleared. The 3D tour uses the same case engine, so typing the same class code into the tour makes its clues match the game, and its evidence stamps can be redeemed in the game for free hints. The Teacher key (code SEAL400) looks up any class code's answers.

Play it at: https://indus.meanwhileinhistory.org/

The site is hosted on Cloudflare Pages (project `indus-case`, also at https://indus-case.pages.dev/), which redeploys on its own after every push to `main`. Its build command copies only `index.html`, `tour/`, `fonts/` and `_headers` into `public/`, so nothing else in this repo is published there. The older copy at https://indus-case.onrender.com/ is a backup and only updates when a deploy is started by hand.

The game is one file, `index.html`. The narrated 3D tour lives in `tour/` on the same site, at https://indus.meanwhileinhistory.org/tour/, with a narration speed menu (1×, 1.15×, 1.3×). It runs in the browser with no logins, and saves each team's progress in that browser.
