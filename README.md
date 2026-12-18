**Open the app: [https://bezoon5.github.io/WBDQuiz/](https://bezoon5.github.io/WBDQuiz/)**

# WBD Quiz

A live quiz show that players answer on their phones. Works in any browser, and on iPhone or iPad
it can be added to the Home Screen (Safari, Share, Add to Home Screen) to run like an app.

| Page | What it is |
| --- | --- |
| `index.html` | Home Screen: **Create or edit a quiz**, **Join a game**, and Settings (version, Check for update) |
| `host.html` | The quiz maker and big-screen show: a library of quizzes, four question types, teams, power-ups, results report, self-paced practice |
| `play/` | The join page players open on their phones |
| `xmas/` | The 2026 Christmas quiz join page (old links to the site root are sent here) |

**Questions stay private.** Nothing in this repository holds a real quiz. Quizzes made in the app are saved
only in the browser of the device that made them; during a show only the current question goes to phones.

**Offline and updates.** `sw.js` keeps a copy of the pages so the app opens without a connection, and fetches
fresh pages whenever there is one. Every few minutes the app reads `version.json`; if it is newer than the
running copy a banner offers the update (on the host, only in the lobby or setup, never mid-show).

**Releasing.** Raise the version in `index.html` (`APP_VERSION`), `host.html` (`APP_VERSION`) and `version.json`
together, and bump `CACHE` in `sw.js`. `node scripts/check-version.js` checks they match.

Live answers go through Firebase Realtime Database (`games/{CODE}/…`).

**Version 1.4** (18 Dec 2026): question-mark logo across the app icon, Home Screen, setup, join page and favicon; a preloaded Family Christmas Quiz (4 rounds, easy, plays in the Christmas theme).

**Version 1.3** (18 Dec 2026): design pass. Quiz setup uses large-title iPhone-style grouped lists with SF-style icons, and the lobby has a QR card with a big game code, round tiles, a big player count, player pills, and a share button.

**Version 1.2**
- **My quizzes:** keep several quizzes in the browser, duplicate them, and export or import them as `.wbdquiz` files.
- **Question types:** multiple choice, type the answer (small typos are accepted), put in order, and closest number. Any question can show a picture on the big screen.
- **Teams mode:** players pick a team when they join; a team's score is the average of its players.
- **Power-ups:** double points once per game, and a streak bonus from 3 right answers in a row.
- **Results report** after a game, to save as PDF or CSV.
- **Self-paced practice:** publish a quiz so people can play it on their own phones at any time (`play/#s=CODE`). Answers are checked on the phone, so it suits practice, not exams.
- **Locked-down database (optional):** with a Firebase Web API key built in, every device signs in anonymously and `firebase-rules.json` limits each game to its host. Publish those rules only after a build with the key is live.
