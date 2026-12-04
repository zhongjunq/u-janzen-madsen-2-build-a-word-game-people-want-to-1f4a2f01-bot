# WORDWELL

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zhongjunq/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-bot/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/zhongjunq/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-bot/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A complete, original word game that runs offline in a desktop browser from its
own files. **Letters rain into a well — spell words from the fallen letters to
drain it before it floods.** A round lasts 90 seconds; the rain falls faster and
faster, and a letter that drops into a full column floods the well and ends the
round. Longer words drain more tiles and score more, rare letters (Q, Z, J, X)
pay 8–10 points each, and a wrong word costs you a penalty letter on the spot.

The twist: the board is the timer. Every letter you leave sitting in the well is
a letter closer to the flood, so you are always choosing between a quick short
word now and a long word that drains more later.

## How to play

Serve the game and open it in desktop Chrome:

```sh
node serve.ts
# open http://localhost:8080
```

| Key | Action |
| --- | --- |
| Click a tile / type a letter | Add it to the word you are building |
| Enter | Spell the word — its tiles vanish, you score |
| Backspace | Undo the last letter |
| Esc | Clear the word |
| HINT button | Shows a word the fallen letters can spell |
| Space | Start |
| P | Pause |
| R | Play again |

## Layout

- `game/` — the static game: `index.html`, `style.css`, `src/words.js` (the
  built-in word list), `src/random.js` (seeded letters and values),
  `src/state.js` (the rules), `src/render.js` (the DOM painter),
  `src/input.js` (keyboard and mouse), `src/shots.js` (deterministic
  screenshot scenes), `src/main.js` (boot and the game loop).
- `screenshots/` — three real renders: title, a round in progress, game over.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`.
- `serve.ts` — a tiny static server for local play.
- `shots.json` — the three screenshot scenes (`?shot=start|play|end&seed=1`).

## Screenshots

The three scenes are staged by `game/src/shots.js` and rendered by the game
itself: `?shot=start&seed=1` (title and how-to-play), `?shot=play&seed=1` (a
round in progress, a word half-built), `?shot=end&seed=1` (the flooded well,
final score).

---

<sub>Entered on [make.fun](https://make.fun/?ref=yean4thj&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
