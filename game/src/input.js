// WORDWELL's input: mouse clicks on tiles and buttons, and the keyboard (type letters,
// Enter to spell, Backspace to undo, Esc to clear, Space to start, P to pause, R to
// restart). One handler object; main.js reads the actions it collects each frame.
import { selectTile, selectLetter, clearSelection } from './state.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_RESTART = 4;
export const ACTION_SPELL = 8;
export const ACTION_CLEAR = 16;
export const ACTION_HINT = 32;

/** Wire the page's input to `state`; returns the action collector for the game loop. */
export function createInput(state, cells) {
  let actions = 0;
  let lastLetterAt = 0;

  function onTileClick(index) {
    if (state.phase !== 'play') return;
    selectTile(state, index);
  }
  for (let index = 0; index < cells.length; index += 1) {
    cells[index].addEventListener('click', () => onTileClick(index));
  }
  document.getElementById('btn-spell').addEventListener('click', () => { actions |= ACTION_SPELL; });
  document.getElementById('btn-clear').addEventListener('click', () => { actions |= ACTION_CLEAR; });
  document.getElementById('btn-hint').addEventListener('click', () => { actions |= ACTION_HINT; });
  document.getElementById('btn-start').addEventListener('click', () => { actions |= ACTION_CONFIRM; });
  document.getElementById('btn-again').addEventListener('click', () => { actions |= ACTION_RESTART; });

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === ' ' || key === 'Enter') {
      event.preventDefault();
      if (state.phase === 'title' || state.phase === 'over') actions |= ACTION_CONFIRM;
      else if (key === 'Enter') actions |= ACTION_SPELL;
      return;
    }
    if (state.phase !== 'play') {
      if (key === 'r' || key === 'R') actions |= ACTION_RESTART;
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      // Ignore key-repeat so a held key does not eat every matching tile at once.
      const now = performance.now();
      if (now - lastLetterAt < 60 && event.repeat) return;
      lastLetterAt = now;
      selectLetter(state, key);
    } else if (key === 'Backspace') {
      event.preventDefault();
      state.selected.pop();
    } else if (key === 'Escape') {
      clearSelection(state);
    } else if (key === 'p' || key === 'P') {
      actions |= ACTION_PAUSE;
    } else if (key === 'r' || key === 'R') {
      actions |= ACTION_RESTART;
    }
  });

  return {
    /** The actions collected since the last call, then cleared. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
  };
}
