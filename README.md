**Open the app: [https://bezoon5.github.io/WBDQuiz/](https://bezoon5.github.io/WBDQuiz/)**

# WBD Quiz

A live quiz show that players answer on their phones. Works in any browser, and on iPhone or iPad
it can be added to the Home Screen (Safari, Share, Add to Home Screen) to run like an app.

| Page | What it is |
| --- | --- |
| `index.html` | Home Screen: **Create or edit a quiz**, **Join a game**, and Settings (version, Check for update) |
| `host.html` | The quiz maker and big-screen show (upload questions, make them from a document, themes, music) |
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
