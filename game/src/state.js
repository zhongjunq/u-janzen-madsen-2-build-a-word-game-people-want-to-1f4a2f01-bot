// WORDWELL's rules, as pure state: no DOM here, so the same code drives the live game
// and the deterministic screenshot scenes. A round is 90 seconds. Letters rain into a
// 7-by-6 well; spelling a word drains its tiles. If a letter falls into a column that
// is already full, the well floods and the round ends.
import { isWord, findWordFromLetters } from './words.js';
import { drawLetter, letterValue } from './random.js';

export const COLS = 7;
export const ROWS = 6;
export const ROUND_SECONDS = 90;
export const MIN_WORD = 3;
export const STEP = 1 / 60;

/** How long between falling letters: it rains faster as the round goes on. */
export function dropInterval(elapsed) {
  const t = Math.min(elapsed / ROUND_SECONDS, 1);
  return 1.6 - 0.7 * t;
}

/** A fresh round for `rng` (a seeded generator from random.js). */
export function createGame(rng) {
  return {
    rng,
    grid: new Array(COLS * ROWS).fill(null),
    selected: [],
    score: 0,
    words: [],
    streak: 0,
    bestWord: null,
    timeLeft: ROUND_SECONDS,
    elapsed: 0,
    dropIn: 1.2,
    phase: 'title',
    overReason: null,
    feedback: { text: 'Spell a word from the fallen letters to drain the well.', kind: 'info' },
    lettersDropped: 0,
    nextTileId: 1,
  };
}

/** The row (0 = top) of the lowest empty cell in `column`, or -1 when it is full. */
export function lowestEmptyRow(state, column) {
  for (let row = ROWS - 1; row >= 0; row -= 1) {
    if (state.grid[row * COLS + column] === null) return row;
  }
  return -1;
}

/** Drop one letter into a random column. A full column floods the well: round over. */
export function dropLetter(state) {
  const column = state.rng.int(COLS);
  const row = lowestEmptyRow(state, column);
  if (row === -1) {
    state.phase = 'over';
    state.overReason = 'flood';
    state.feedback = { text: 'The well flooded! A letter had nowhere to fall.', kind: 'bad' };
    return false;
  }
  const letter = drawLetter(state.rng);
  state.grid[row * COLS + column] = {
    id: state.nextTileId,
    letter,
    value: letterValue(letter),
  };
  state.nextTileId += 1;
  state.lettersDropped += 1;
  return true;
}

/** Let the tiles above a gap fall down, column by column, after words are cleared. */
export function settleWell(state) {
  for (let column = 0; column < COLS; column += 1) {
    const stack = [];
    for (let row = ROWS - 1; row >= 0; row -= 1) {
      const tile = state.grid[row * COLS + column];
      if (tile !== null) stack.push(tile);
    }
    for (let row = ROWS - 1; row >= 0; row -= 1) {
      state.grid[row * COLS + column] = stack[ROWS - 1 - row] ?? null;
    }
  }
}

/** The word the player has picked out so far, in the order it was picked. */
export function currentWord(state) {
  return state.selected.map((index) => state.grid[index]?.letter ?? '').join('');
}

/** The point value of the word currently picked out (before any length bonus). */
export function currentWordValue(state) {
  return state.selected.reduce((sum, index) => sum + (state.grid[index]?.value ?? 0), 0);
}

/** Toggle a tile in or out of the word being built. */
export function selectTile(state, index) {
  const at = state.selected.indexOf(index);
  if (at !== -1) state.selected.splice(at, 1);
  else if (state.grid[index] !== null) state.selected.push(index);
}

/** Pick an unpicked tile carrying `letter` (topmost first) for keyboard typing. */
export function selectLetter(state, letter) {
  const upper = letter.toUpperCase();
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLS; column += 1) {
      const index = row * COLS + column;
      const tile = state.grid[index];
      if (tile !== null && tile.letter === upper && !state.selected.includes(index)) {
        state.selected.push(index);
        return true;
      }
    }
  }
  return false;
}

/** Clear the word being built, keeping the tiles where they are. */
export function clearSelection(state) {
  state.selected = [];
}

/** Points for a word: its letters' values, plus a length bonus and a streak bonus. */
export function scoreWord(state, word, value) {
  const lengthBonus = (word.length - MIN_WORD + 1) * 5;
  const streakBonus = state.streak > 0 ? state.streak * 10 : 0;
  return value + lengthBonus + streakBonus;
}

/** Spell the word currently picked out. Returns 'ok', 'short' or 'not-a-word'. */
export function submitWord(state) {
  const word = currentWord(state);
  if (word.length < MIN_WORD) {
    state.feedback = { text: `"${word || '…'}" is too short — words need ${MIN_WORD} letters or more.`, kind: 'bad' };
    return 'short';
  }
  if (!isWord(word)) {
    state.streak = 0;
    state.feedback = { text: `"${word}" is not in the word list — and a penalty letter falls.`, kind: 'bad' };
    clearSelection(state);
    dropLetter(state);
    return 'not-a-word';
  }
  const value = currentWordValue(state);
  const points = scoreWord(state, word, value);
  state.score += points;
  state.streak += 1;
  state.words.push({ word, points });
  if (state.bestWord === null || points > state.bestWord.points) state.bestWord = { word, points };
  const picked = [...state.selected];
  for (const index of picked) state.grid[index] = null;
  clearSelection(state);
  settleWell(state);
  const longNote = word.length >= 6 ? ' Long word!' : '';
  const streakNote = state.streak >= 2 ? ` Streak x${state.streak}!` : '';
  state.feedback = { text: `${word}  +${points} points.${longNote}${streakNote}`, kind: 'good' };
  return 'ok';
}

/** Advance a running round by `dt` seconds: the clock and the falling letters. */
export function stepRound(state, dt) {
  if (state.phase !== 'play') return;
  state.elapsed += dt;
  state.timeLeft = Math.max(0, ROUND_SECONDS - state.elapsed);
  state.dropIn -= dt;
  while (state.dropIn <= 0 && state.phase === 'play') {
    dropLetter(state);
    state.dropIn += dropInterval(state.elapsed);
  }
  if (state.phase === 'play' && state.timeLeft <= 0) {
    state.phase = 'over';
    state.overReason = 'time';
    state.feedback = { text: 'Time! The well held — just barely.', kind: 'info' };
  }
}

/** A slow rain behind the title screen: never floods, it just keeps the well alive. */
export function stepTitle(state, dt) {
  state.dropIn -= dt;
  if (state.dropIn > 0) return;
  state.dropIn = 2.0;
  const open = [];
  for (let column = 0; column < COLS; column += 1) {
    if (lowestEmptyRow(state, column) !== -1) open.push(column);
  }
  if (open.length === 0) {
    state.grid.fill(null);
    return;
  }
  const column = state.rng.pick(open);
  const row = lowestEmptyRow(state, column);
  const letter = drawLetter(state.rng);
  state.grid[row * COLS + column] = { id: state.nextTileId, letter, value: letterValue(letter) };
  state.nextTileId += 1;
}

/** Start a fresh round from the title or game-over screen. */
export function startRound(state) {
  state.grid.fill(null);
  state.selected = [];
  state.score = 0;
  state.words = [];
  state.streak = 0;
  state.bestWord = null;
  state.timeLeft = ROUND_SECONDS;
  state.elapsed = 0;
  state.dropIn = 1.2;
  state.phase = 'play';
  state.overReason = null;
  state.feedback = { text: 'Letters are falling — spell a word!', kind: 'info' };
  state.lettersDropped = 0;
}

/** The longest word the fallen letters can spell right now (for the hint button). */
export function hintWord(state) {
  const letters = state.grid.filter((tile) => tile !== null).map((tile) => tile.letter);
  return findWordFromLetters(letters);
}

/** How full the well is, 0 to 1, for the flood meter. */
export function wellFullness(state) {
  const filled = state.grid.filter((tile) => tile !== null).length;
  return filled / (COLS * ROWS);
}
