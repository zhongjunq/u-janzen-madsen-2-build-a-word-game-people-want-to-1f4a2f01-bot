// Seeded randomness for WORDWELL: one tiny generator (mulberry32) so a round can be
// replayed exactly from ?seed=N, plus the letter bag and the point value of each letter.

/** A small deterministic PRNG: mulberry32. `next()` returns a float in [0, 1). */
export function createRandom(seed) {
  let a = seed >>> 0;
  return {
    next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    /** An integer in [0, n). */
    int(n) {
      return Math.floor(this.next() * n);
    },
    /** One element of `items`, uniformly. */
    pick(items) {
      return items[this.int(items.length)];
    },
  };
}

// English letter frequencies, as a bag string: picking one character of it draws a
// letter with roughly its real-world frequency (E common, Q and Z rare).
const LETTER_BAG =
  'EEEEEEEEEEEE' +
  'AAAAAAAAA' +
  'IIIIIIIII' +
  'OOOOOOOO' +
  'NNNNNN' +
  'RRRRRR' +
  'TTTTTT' +
  'LLLL' +
  'SSSS' +
  'UUUU' +
  'DDDD' +
  'GGG' +
  'BB' + 'CC' + 'MM' + 'PP' +
  'FF' + 'HH' + 'VV' + 'WW' + 'YY' +
  'K' + 'J' + 'X' + 'Q' + 'Z';

// Scrabble-style point values: common letters are cheap, rare letters pay.
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

/** The point value printed on a tile. */
export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

/** Draw one letter from the frequency bag with `rng`. */
export function drawLetter(rng) {
  return LETTER_BAG[rng.int(LETTER_BAG.length)];
}
