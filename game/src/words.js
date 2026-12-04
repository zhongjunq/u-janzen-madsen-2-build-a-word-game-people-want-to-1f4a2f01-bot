// WORDWELL's built-in word list: a few hundred common English words, written for this
// game. No word is fetched from anywhere; the game only ever accepts words from this list.
export const WORD_LIST = [
  // 3 letters
  'cat', 'dog', 'sun', 'run', 'fun', 'top', 'box', 'red', 'bed', 'egg', 'map', 'sea',
  'sky', 'ant', 'bee', 'cow', 'pig', 'hen', 'fox', 'owl', 'rat', 'bat', 'hat', 'cap',
  'cup', 'pen', 'car', 'bus', 'van', 'jet', 'ice', 'mud', 'pie', 'jam', 'tea', 'oak',
  'elm', 'ash', 'fig', 'nut', 'pea', 'rye', 'oat', 'ink', 'art', 'ear', 'eye', 'arm',
  'leg', 'toe', 'lip', 'jaw', 'rib', 'air', 'day', 'joy', 'sad', 'mad', 'old', 'new',
  'big', 'hot', 'wet', 'dry', 'low', 'far', 'one', 'two', 'six', 'ten', 'add', 'ask',
  'try', 'cry', 'fly', 'buy', 'pay', 'say', 'get', 'got', 'let', 'put', 'cut', 'hit',
  'sit', 'set', 'win', 'lot', 'kid', 'man', 'boy', 'mom', 'dad', 'son', 'pal', 'gem',
  'key', 'zoo', 'web', 'net', 'log', 'dot', 'zip', 'mix', 'fix', 'six', 'elf', 'imp',
  'cab', 'can', 'ban', 'fan', 'bag', 'rag', 'tag', 'pan', 'ran', 'tan', 'bar', 'tar',
  'jar', 'eat', 'see', 'tie', 'hop', 'mop', 'pop', 'cop', 'die', 'lie', 'doe', 'gas',
  'has', 'was', 'her', 'him', 'his', 'she', 'who', 'why', 'how', 'all', 'any', 'and',
  'the', 'for', 'but', 'not', 'you', 'are', 'may', 'ago', 'off', 'out', 'own', 'per',
  'yet', 'end', 'few', 'god', 'apt', 'arc', 'ape', 'bad', 'bib', 'bin', 'bit', 'bob',
  'bog', 'boo', 'bug', 'bun', 'cod', 'cog', 'cub', 'cud', 'cue', 'dab', 'den', 'dew',
  'did', 'dig', 'dim', 'din', 'dip', 'doc', 'dub', 'dud', 'due', 'dug', 'eel', 'emu',
  'era', 'eve', 'ewe', 'fat', 'fed', 'fee', 'fen', 'fib', 'fin', 'fir', 'fit', 'fog',
  'fur', 'gab', 'gag', 'gal', 'gap', 'gig', 'gin', 'gum', 'gun', 'gut', 'guy', 'ham',
  'hay', 'hid', 'hip', 'hog', 'hub', 'hue', 'hug', 'hum', 'hut', 'ill', 'inn', 'ion',
  'its', 'job', 'jog', 'jug', 'jut', 'keg', 'ken', 'kin', 'kit', 'lab', 'lad', 'lag',
  'lap', 'law', 'lay', 'lid', 'lit', 'mar', 'mat', 'men', 'met', 'mob', 'mug', 'nag',
  'nap', 'nil', 'nod', 'nor', 'now', 'nun', 'oar', 'odd', 'oil', 'opt', 'orb', 'ore',
  'our', 'pad', 'par', 'pat', 'paw', 'pet', 'pin', 'pit', 'pod', 'pot', 'pry', 'pub',
  'pun', 'pup', 'rap', 'raw', 'ray', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot',
  'row', 'rub', 'rue', 'rug', 'rum', 'rut', 'sap', 'sat', 'saw', 'sew', 'shy', 'sin',
  'sip', 'sir', 'ski', 'sly', 'sob', 'sod', 'sop', 'sow', 'soy', 'spa', 'spy', 'sub',
  'tab', 'tap', 'tin', 'tip', 'ton', 'tow', 'toy', 'tub', 'tug', 'use', 'vat', 'vet',
  'via', 'vow', 'war', 'wax', 'way', 'wed', 'wig', 'wit', 'woe', 'won', 'wow', 'yak',
  'yam', 'yap', 'yaw', 'yea', 'yes', 'yew', 'zap',
  // 4 letters
  'word', 'game', 'play', 'rain', 'fall', 'well', 'drop', 'tile', 'spell', 'score',
  'flood', 'water', 'light', 'cloud', 'storm', 'river', 'stone', 'beach', 'flower',
  'happy', 'lucky', 'brave', 'quick', 'kind', 'warm', 'cool', 'soft', 'hard', 'free',
  'safe', 'wild', 'calm', 'dark', 'gold', 'blue', 'pink', 'gray', 'book', 'read',
  'sing', 'dance', 'jump', 'swim', 'climb', 'cook', 'bake', 'grow', 'plant', 'make',
  'take', 'give', 'find', 'keep', 'hold', 'laugh', 'smile', 'sleep', 'dream', 'watch',
  'list', 'apple', 'bread', 'honey', 'sugar', 'lemon', 'melon', 'grape', 'peach',
  'mango', 'berry', 'house', 'home', 'room', 'door', 'wall', 'roof', 'fire', 'wind',
  'snow', 'star', 'moon', 'tree', 'leaf', 'bird', 'fish', 'frog', 'bear', 'wolf',
  'deer', 'duck', 'goat', 'lion', 'cake', 'milk', 'rice', 'soup', 'meat', 'salt',
  'song', 'tune', 'band', 'drum', 'bell', 'ring', 'road', 'path', 'town', 'city',
  'farm', 'ship', 'boat', 'train', 'plane', 'bike', 'king', 'hero', 'wise', 'true',
  'good', 'best', 'most', 'only', 'open', 'shut', 'over', 'high', 'deep', 'long',
  'wide', 'full', 'fast', 'easy', 'rich', 'poor', 'young', 'glad', 'proud', 'neat',
  'tiny', 'huge', 'cute', 'sweet', 'sour', 'salt', 'sick', 'well', 'ill', 'tired',
  'busy', 'lazy', 'noisy', 'quiet', 'bright', 'sunny', 'rainy', 'windy', 'snowy',
  'green', 'brown', 'white', 'black', 'purple', 'orange', 'silver', 'golden',
  // 5 letters
  'apple', 'river', 'cloud', 'storm', 'beach', 'light', 'night', 'dream', 'magic',
  'brave', 'quick', 'happy', 'lucky', 'music', 'dance', 'smile', 'laugh', 'sleep',
  'water', 'stone', 'house', 'table', 'chair', 'bread', 'honey', 'lemon', 'grape',
  'peach', 'mango', 'berry', 'cherry', 'banana', 'orange', 'potato', 'tomato',
  'carrot', 'onion', 'garlic', 'pepper', 'salad', 'pizza', 'pasta', 'noodle',
  'garden', 'market', 'summer', 'winter', 'spring', 'autumn', 'castle', 'dragon',
  'wizard', 'pirate', 'rocket', 'planet', 'jungle', 'desert', 'forest', 'valley',
  'harbor', 'island', 'bridge', 'tower', 'candle', 'puzzle', 'travel', 'wonder',
  'golden', 'silver', 'copper', 'marble', 'velvet', 'cotton', 'cheese', 'butter',
  'eagle', 'tiger', 'horse', 'sheep', 'mouse', 'snake', 'shark', 'whale', 'zebra',
  'panda', 'koala', 'monkey', 'rabbit', 'donkey', 'turkey', 'camel', 'donut',
  'candy', 'cookie', 'coffee', 'juice', 'cream', 'frost', 'flame', 'smoke',
  'steam', 'wave', 'tide', 'coral', 'pearl', 'shell', 'sand', 'rock', 'clay',
  'glass', 'metal', 'paper', 'cloth', 'silk', 'wool', 'linen', 'paint', 'draw',
  'write', 'speak', 'think', 'learn', 'teach', 'study', 'build', 'plant', 'climb',
  'swim', 'jump', 'dance', 'sing', 'play', 'watch', 'follow', 'answer', 'quest',
  'sunset', 'rainbow', 'thunder', 'snowman', 'popcorn', 'backpack', 'notebook',
  'pencil', 'guitar', 'violin', 'piano', 'trumpet', 'drums', 'flute', 'singer',
  'dancer', 'farmer', 'doctor', 'teacher', 'baker', 'pilot', 'sailor', 'artist',
  'writer', 'eager', 'proud', 'noble', 'gentle', 'honest', 'clever', 'shy', 'bold',
  'calm', 'jolly', 'merry', 'witty', 'curious', 'patient', 'brave', 'loyal',
  // 6 letters
  'garden', 'market', 'summer', 'winter', 'autumn', 'spring', 'castle', 'dragon',
  'wizard', 'pirate', 'rocket', 'planet', 'jungle', 'desert', 'forest', 'valley',
  'harbor', 'island', 'bridge', 'tower', 'candle', 'puzzle', 'travel', 'wonder',
  'golden', 'silver', 'marble', 'velvet', 'cotton', 'cheese', 'butter', 'honey',
  'banana', 'orange', 'potato', 'tomato', 'carrot', 'pepper', 'salad', 'noodle',
  'monkey', 'rabbit', 'donkey', 'turkey', 'candy', 'cookie', 'coffee', 'cream',
  'frost', 'flame', 'smoke', 'steam', 'coral', 'pearl', 'shell', 'glass',
  'metal', 'paper', 'cloth', 'paint', 'think', 'learn', 'teach', 'study',
  'build', 'follow', 'answer', 'sunset', 'rainbow', 'thunder', 'snowman',
  'popcorn', 'backpack', 'notebook', 'pencil', 'guitar', 'violin', 'piano',
  'trumpet', 'singer', 'dancer', 'farmer', 'doctor', 'teacher', 'baker',
  'pilot', 'sailor', 'artist', 'writer', 'letter', 'number', 'mother',
  'father', 'sister', 'brother', 'friend', 'family', 'people', 'person',
  'world', 'earth', 'country', 'village', 'street', 'corner', 'window',
  'kitchen', 'dinner', 'lunch', 'morning', 'evening', 'sunrise', 'midnight',
  'birthday', 'holiday', 'weekend', 'journey', 'treasure', 'mystery',
  'secret', 'legend', 'story', 'poem', 'novel', 'comic', 'movie', 'concert',
  'festival', 'parade', 'circus', 'museum', 'library', 'school',
  'hospital', 'airport', 'station', 'bakery', 'flower', 'blossom', 'meadow',
  'prairie', 'canyon', 'cliff', 'cave', 'lake', 'ocean', 'coast', 'shore',
  'wave', 'tide', 'storm', 'cloud', 'sunshine', 'moonlight', 'firefly',
  'butterfly', 'ladybug', 'honeybee', 'dragonfly', 'elephant', 'giraffe',
  'kangaroo', 'penguin', 'dolphin', 'octopus', 'chocolate', 'strawberry',
  'blueberry', 'raspberry', 'pineapple', 'watermelon', 'vegetable', 'cucumber',
  'broccoli', 'sandwich', 'hamburger', 'spaghetti', 'chicken', 'sausage',
  'pancake', 'waffle', 'muffin', 'cupcake', 'brownie', 'lemonade', 'milkshake',
  'smoothie', 'adventure', 'afternoon', 'breakfast', 'theatre', 'bathroom',
  'question', 'starlight', 'grasshopper', 'jellyfish', 'crocodile',
  'cauliflower', 'notebook', 'backpack', 'popcorn', 'snowman', 'thunder',
  'lightning', 'trumpet', 'guitar', 'violin', 'piano', 'singer', 'dancer',
  'farmer', 'doctor', 'teacher', 'baker', 'pilot', 'sailor', 'artist',
  'writer', 'letter', 'number', 'mother', 'father', 'sister', 'brother',
  'friend', 'family', 'people', 'person', 'world', 'earth', 'country',
  'village', 'street', 'corner', 'window', 'kitchen', 'dinner', 'lunch',
  'holiday', 'weekend', 'journey', 'mystery', 'secret', 'legend', 'concert',
  'festival', 'museum', 'library', 'hospital', 'airport', 'station', 'bakery',
  'blossom', 'meadow', 'prairie', 'canyon', 'ocean', 'rainbow', 'sunshine',
  'moonlight', 'firefly', 'butterfly', 'ladybug', 'honeybee', 'dragonfly',
  'elephant', 'giraffe', 'kangaroo', 'penguin', 'dolphin', 'octopus',
  'chocolate', 'strawberry', 'blueberry', 'raspberry', 'pineapple',
  'watermelon', 'vegetable', 'cucumber', 'broccoli', 'sandwich', 'hamburger',
  'spaghetti', 'chicken', 'sausage', 'pancake', 'cupcake', 'brownie',
  'lemonade', 'milkshake', 'smoothie', 'adventure', 'afternoon', 'breakfast',
  'theatre', 'bathroom', 'question', 'starlight', 'grasshopper', 'jellyfish',
  'crocodile', 'cauliflower',
  // 7-8 letters
  'morning', 'evening', 'sunrise', 'midnight', 'birthday', 'holiday', 'weekend',
  'journey', 'treasure', 'mystery', 'secret', 'legend', 'concert', 'festival',
  'parade', 'circus', 'museum', 'library', 'school', 'hospital', 'airport',
  'station', 'bakery', 'flower', 'blossom', 'meadow', 'prairie', 'canyon',
  'ocean', 'rainbow', 'sunshine', 'moonlight', 'firefly', 'butterfly',
  'ladybug', 'honeybee', 'dragonfly', 'elephant', 'giraffe', 'kangaroo',
  'penguin', 'dolphin', 'octopus', 'chocolate', 'strawberry', 'blueberry',
  'raspberry', 'pineapple', 'watermelon', 'vegetable', 'cucumber', 'broccoli',
  'sandwich', 'hamburger', 'spaghetti', 'chicken', 'sausage', 'pancake',
  'waffle', 'muffin', 'cupcake', 'brownie', 'lemonade', 'milkshake',
  'smoothie', 'adventure', 'afternoon', 'breakfast', 'theatre', 'bathroom',
  'question', 'starlight', 'grasshopper', 'jellyfish', 'crocodile',
  'cauliflower', 'notebook', 'backpack', 'popcorn', 'snowman', 'thunder',
  'lightning', 'trumpet', 'guitar', 'violin', 'piano', 'singer', 'dancer',
  'farmer', 'doctor', 'teacher', 'baker', 'pilot', 'sailor', 'artist',
  'writer', 'letter', 'number', 'mother', 'father', 'sister', 'brother',
  'friend', 'family', 'people', 'person', 'world', 'earth', 'country',
  'village', 'street', 'corner', 'window', 'kitchen', 'dinner', 'lunch',
  'holiday', 'weekend', 'journey', 'mystery', 'secret', 'legend', 'concert',
  'festival', 'museum', 'library', 'hospital', 'airport', 'station', 'bakery',
  'blossom', 'meadow', 'prairie', 'canyon', 'ocean', 'rainbow', 'sunshine',
  'moonlight', 'firefly', 'butterfly', 'ladybug', 'honeybee', 'dragonfly',
  'elephant', 'giraffe', 'kangaroo', 'penguin', 'dolphin', 'octopus',
  'chocolate', 'strawberry', 'blueberry', 'raspberry', 'pineapple',
  'watermelon', 'vegetable', 'cucumber', 'broccoli', 'sandwich', 'hamburger',
  'spaghetti', 'chicken', 'sausage', 'pancake', 'cupcake', 'brownie',
  'lemonade', 'milkshake', 'smoothie', 'adventure', 'afternoon', 'breakfast',
  'theatre', 'bathroom', 'question', 'starlight', 'grasshopper', 'jellyfish',
  'crocodile', 'cauliflower',
];

// De-duplicated, lower-cased, 3 letters or more, sorted longest first for the autopilot.
const WORD_SET = new Set();
for (const word of WORD_LIST) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length >= 3) WORD_SET.add(clean);
}
export const WORDS = [...WORD_SET].sort((a, b) => b.length - a.length || a.localeCompare(b));

/** True when `word` (any case) is in the list and at least 3 letters long. */
export function isWord(word) {
  return typeof word === 'string' && word.length >= 3 && WORD_SET.has(word.toLowerCase());
}

/** Count how many of each letter a string holds. */
export function letterCounts(text) {
  const counts = {};
  for (const letter of text.toLowerCase()) counts[letter] = (counts[letter] ?? 0) + 1;
  return counts;
}

/**
 * The longest word in the list that the given letters can spell (each letter used at
 * most once). Used by the screenshot autopilot, and by the in-game hint button.
 */
export function findWordFromLetters(letters, maxLength = 8) {
  const have = letterCounts(letters.join(''));
  for (const word of WORDS) {
    if (word.length > maxLength) continue;
    const need = letterCounts(word);
    let ok = true;
    for (const letter of Object.keys(need)) {
      if ((have[letter] ?? 0) < need[letter]) { ok = false; break; }
    }
    if (ok) return word;
  }
  return null;
}
