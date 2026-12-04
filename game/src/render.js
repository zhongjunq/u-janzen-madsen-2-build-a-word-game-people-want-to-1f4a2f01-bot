// WORDWELL's painter: one DOM update per frame from the state. The well is 42 cells
// built once; each frame only their letters, values and selection classes change.
import { COLS, ROWS, ROUND_SECONDS, currentWord, currentWordValue, wellFullness } from './state.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Build the renderer for the page's elements. */
export function createRenderer() {
  const well = document.getElementById('well');
  const cells = [];
  for (let index = 0; index < COLS * ROWS; index += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = String(index);
    well.appendChild(cell);
    cells.push(cell);
  }
  const el = (id) => document.getElementById(id);
  const refs = {
    score: el('score'), time: el('time'), best: el('best'),
    timerfill: el('timerfill'), floodfill: el('floodfill'), floodpct: el('floodpct'),
    currentWord: el('current-word'), wordvalue: el('wordvalue'), feedback: el('feedback'),
    wordcount: el('wordcount'), wordlist: el('wordlist'),
    overlay: el('overlay'), titleScreen: el('overlay-title-screen'), overScreen: el('overlay-over-screen'),
    overHeading: el('over-heading'), overReason: el('over-reason'), overStats: el('over-stats'),
    btnSpell: el('btn-spell'), btnClear: el('btn-clear'), btnHint: el('btn-hint'),
  };
  let lastDroppedId = 0;

  /** Paint one frame of `state` on `screen`, with `best` the saved best score. */
  function draw(state, screen, best) {
    refs.score.textContent = String(state.score);
    const seconds = Math.ceil(state.timeLeft);
    refs.time.textContent = String(seconds);
    refs.time.classList.toggle('low', screen === SCREEN_PLAY && seconds <= 15);
    refs.best.textContent = String(Math.max(best, state.score));
    refs.timerfill.style.width = `${(state.timeLeft / ROUND_SECONDS) * 100}%`;
    refs.timerfill.classList.toggle('low', seconds <= 15);

    const full = wellFullness(state);
    refs.floodfill.style.width = `${Math.round(full * 100)}%`;
    refs.floodfill.classList.toggle('hot', full >= 0.75);
    refs.floodpct.textContent = `${Math.round(full * 100)}% full`;

    const picked = new Set(state.selected);
    for (let index = 0; index < COLS * ROWS; index += 1) {
      const tile = state.grid[index];
      const cell = cells[index];
      if (tile === null) {
        if (cell.className !== 'cell') {
          cell.className = 'cell';
          cell.textContent = '';
        }
        continue;
      }
      const wanted = `tile${tile.value >= 5 ? ' rare' : ''}${picked.has(index) ? ' selected' : ''}${tile.id > lastDroppedId ? ' just-dropped' : ''}`;
      if (cell.dataset.tile !== String(tile.id) || cell.dataset.cls !== wanted) {
        cell.className = wanted;
        cell.dataset.tile = String(tile.id);
        cell.dataset.cls = wanted;
        cell.innerHTML = '';
        cell.appendChild(document.createTextNode(tile.letter));
        const val = document.createElement('span');
        val.className = 'val';
        val.textContent = String(tile.value);
        cell.appendChild(val);
      }
    }
    if (state.lettersDropped > 0) lastDroppedId = state.nextTileId - 1;

    const word = currentWord(state);
    if (word.length === 0) {
      refs.currentWord.innerHTML = '<span class="placeholder">Click letters, or type, to build a word…</span>';
      refs.wordvalue.textContent = '';
    } else {
      refs.currentWord.textContent = word;
      refs.wordvalue.innerHTML = `letters <b>${currentWordValue(state)}</b> · length bonus <b>+${(word.length - 2) * 5}</b>`;
    }
    refs.feedback.textContent = state.feedback.text;
    refs.feedback.className = state.feedback.kind;

    refs.wordcount.textContent = String(state.words.length);
    const recent = state.words.slice(-5).reverse();
    refs.wordlist.innerHTML = recent.length === 0
      ? '<li class="empty">No words yet — the rain has started.</li>'
      : recent.map((entry) => `<li>${entry.word} <span class="pts">+${entry.points}</span></li>`).join('');

    const playing = screen === SCREEN_PLAY || screen === SCREEN_PAUSED;
    refs.btnSpell.disabled = !playing;
    refs.btnClear.disabled = !playing;
    refs.btnHint.disabled = !playing;

    if (screen === SCREEN_TITLE) {
      refs.overlay.classList.remove('hidden');
      refs.titleScreen.classList.remove('hidden');
      refs.overScreen.classList.add('hidden');
    } else if (screen === SCREEN_OVER) {
      refs.overlay.classList.remove('hidden');
      refs.titleScreen.classList.add('hidden');
      refs.overScreen.classList.remove('hidden');
      refs.overHeading.textContent = state.overReason === 'flood' ? 'THE WELL FLOODED!' : "TIME'S UP!";
      refs.overReason.textContent = state.overReason === 'flood'
        ? 'A letter fell into a full column and the well overflowed.'
        : 'Ninety seconds of rain, survived — the well held.';
      const bestWord = state.bestWord === null ? '—' : `${state.bestWord.word} (+${state.bestWord.points})`;
      refs.overStats.innerHTML =
        `<div class="ost"><span class="olabel">SCORE</span><span class="oval">${state.score}</span></div>` +
        `<div class="ost"><span class="olabel">WORDS</span><span class="oval">${state.words.length}</span></div>` +
        `<div class="ost"><span class="olabel">BEST WORD</span><span class="oval" style="font-size:20px;line-height:1.4">${bestWord}</span></div>`;
    } else {
      refs.overlay.classList.add('hidden');
    }
  }

  return { draw, cells };
}
