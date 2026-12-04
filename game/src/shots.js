// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh well for a fixed time, steered by a simple autopilot (when the
// well holds enough letters, spell the longest word it can), so the frame is what a
// short game really looks like and the same seed always gives the same frame.
import { STEP, startRound, stepRound, stepTitle, submitWord, selectLetter, hintWord } from './state.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 6;
const PLAY_SECONDS = 20;
const END_PLAY_SECONDS = 18;
const END_LIMIT_SECONDS = 400;
const AUTOPILOT_EVERY = 0.5;
const AUTOPILOT_MIN_TILES = 9;

/** How many tiles are in the well right now. */
function tileCount(state) {
  return state.grid.filter((tile) => tile !== null).length;
}

/** Spell `word` with the tiles in the well: pick each letter, then submit. */
function spellWord(state, word) {
  for (const letter of word) selectLetter(state, letter);
  submitWord(state);
}

/** One autopilot beat: if the well is full enough, spell its longest word. */
function autopilotBeat(state) {
  if (tileCount(state) < AUTOPILOT_MIN_TILES) return;
  const word = hintWord(state);
  if (word !== null) spellWord(state, word);
}

/** Run the round forward for `seconds`, autopilot beating every half second. */
function simulatePlay(state, seconds) {
  let sinceBeat = 0;
  for (let t = 0; t < seconds; t += STEP) {
    stepRound(state, STEP);
    if (state.phase !== 'play') break;
    sinceBeat += STEP;
    if (sinceBeat >= AUTOPILOT_EVERY) {
      sinceBeat = 0;
      autopilotBeat(state);
    }
  }
}

/** Empty the well and the score, keeping the seeded generator. */
function freshState(state) {
  startRound(state);
  state.phase = 'title';
  state.score = 0;
  state.words = [];
  state.streak = 0;
  state.bestWord = null;
  state.feedback = { text: 'Letters are falling — spell a word!', kind: 'info' };
}

/**
 * Set `state` to the named scene (start, play or end; any other name is start) and
 * return the screen to draw over it and the best score to show.
 */
export function stageShot(name, state) {
  freshState(state);
  if (name !== 'play' && name !== 'end') {
    for (let t = 0; t < START_SECONDS; t += STEP) stepTitle(state, STEP);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  startRound(state);
  simulatePlay(state, name === 'end' ? END_PLAY_SECONDS : PLAY_SECONDS);
  if (name === 'play') {
    // Leave a word half-built, so the word bar shows a word in progress. If no word
    // in the list fits the fallen letters, pick any three tiles instead — the bar
    // still shows a word being built.
    const word = hintWord(state);
    if (word !== null) {
      for (const letter of word.slice(0, 3)) selectLetter(state, letter);
    } else {
      let picked = 0;
      for (let index = 0; index < state.grid.length && picked < 3; index += 1) {
        if (state.grid[index] !== null) {
          state.selected.push(index);
          picked += 1;
        }
      }
    }
    return { screen: SCREEN_PLAY, best: state.score };
  }
  // End: stop spelling and let the rain keep falling until the well floods (or time).
  for (let t = 0; t < END_LIMIT_SECONDS && state.phase === 'play'; t += STEP) {
    stepRound(state, STEP);
  }
  return { screen: state.phase === 'over' ? SCREEN_OVER : SCREEN_PLAY, best: state.score };
}
