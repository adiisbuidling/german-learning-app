// Comprehensive A1 German vocabulary bank organized by topics
// Each word includes: German word, English translation, word type, and difficulty level

const vocabulary = {
  // Basic verbs (most common, essential for sentence building)
  verbs: [
    { de: 'sein', en: 'to be', type: 'verb', level: 1 },
    { de: 'haben', en: 'to have', type: 'verb', level: 1 },
    { de: 'gehen', en: 'to go', type: 'verb', level: 1 },
    { de: 'kommen', en: 'to come', type: 'verb', level: 1 },
    { de: 'machen', en: 'to make/do', type: 'verb', level: 1 },
    { de: 'sagen', en: 'to say', type: 'verb', level: 1 },
    { de: 'trinken', en: 'to drink', type: 'verb', level: 1 },
    { de: 'essen', en: 'to eat', type: 'verb', level: 1 },
    { de: 'spielen', en: 'to play', type: 'verb', level: 1 },
    { de: 'lernen', en: 'to learn', type: 'verb', level: 1 },
    { de: 'arbeiten', en: 'to work', type: 'verb', level: 2 },
    { de: 'wohnen', en: 'to live', type: 'verb', level: 2 },
    { de: 'heißen', en: 'to be called', type: 'verb', level: 1 },
    { de: 'sprechen', en: 'to speak', type: 'verb', level: 2 },
    { de: 'schreiben', en: 'to write', type: 'verb', level: 2 },
    { de: 'lesen', en: 'to read', type: 'verb', level: 2 },
    { de: 'sehen', en: 'to see', type: 'verb', level: 2 },
    { de: 'hören', en: 'to hear', type: 'verb', level: 2 },
    { de: 'kochen', en: 'to cook', type: 'verb', level: 2 },
    { de: 'kaufen', en: 'to buy', type: 'verb', level: 2 },
    { de: 'schlafen', en: 'to sleep', type: 'verb', level: 2 },
    { de: 'lieben', en: 'to love', type: 'verb', level: 2 },
    { de: 'mögen', en: 'to like', type: 'verb', level: 2 },
    { de: 'wollen', en: 'to want', type: 'verb', level: 2 },
    { de: 'können', en: 'can/to be able to', type: 'verb', level: 2 },
    { de: 'müssen', en: 'must/to have to', type: 'verb', level: 3 },
    { de: 'sollen', en: 'should', type: 'verb', level: 3 },
    { de: 'dürfen', en: 'may/to be allowed to', type: 'verb', level: 3 },
    { de: 'brauchen', en: 'to need', type: 'verb', level: 2 },
    { de: 'finden', en: 'to find', type: 'verb', level: 2 },
  ],

  // Pronouns and basic words
  pronouns: [
    { de: 'ich', en: 'I', type: 'pronoun', level: 1 },
    { de: 'du', en: 'you (informal)', type: 'pronoun', level: 1 },
    { de: 'er', en: 'he', type: 'pronoun', level: 1 },
    { de: 'sie', en: 'she/they', type: 'pronoun', level: 1 },
    { de: 'es', en: 'it', type: 'pronoun', level: 1 },
    { de: 'wir', en: 'we', type: 'pronoun', level: 1 },
    { de: 'ihr', en: 'you (plural informal)', type: 'pronoun', level: 1 },
    { de: 'Sie', en: 'you (formal)', type: 'pronoun', level: 1 },
    { de: 'mein', en: 'my', type: 'possessive', level: 1 },
    { de: 'dein', en: 'your', type: 'possessive', level: 1 },
    { de: 'sein', en: 'his', type: 'possessive', level: 1 },
    { de: 'ihr', en: 'her', type: 'possessive', level: 1 },
    { de: 'unser', en: 'our', type: 'possessive', level: 2 },
  ],

  // Family members
  family: [
    { de: 'Familie', en: 'family', type: 'noun', level: 1, gender: 'die' },
    { de: 'Mutter', en: 'mother', type: 'noun', level: 1, gender: 'die' },
    { de: 'Vater', en: 'father', type: 'noun', level: 1, gender: 'der' },
    { de: 'Eltern', en: 'parents', type: 'noun', level: 1, gender: 'die' },
    { de: 'Kind', en: 'child', type: 'noun', level: 1, gender: 'das' },
    { de: 'Sohn', en: 'son', type: 'noun', level: 1, gender: 'der' },
    { de: 'Tochter', en: 'daughter', type: 'noun', level: 1, gender: 'die' },
    { de: 'Bruder', en: 'brother', type: 'noun', level: 1, gender: 'der' },
    { de: 'Schwester', en: 'sister', type: 'noun', level: 1, gender: 'die' },
    { de: 'Großmutter', en: 'grandmother', type: 'noun', level: 2, gender: 'die' },
    { de: 'Großvater', en: 'grandfather', type: 'noun', level: 2, gender: 'der' },
    { de: 'Oma', en: 'grandma', type: 'noun', level: 1, gender: 'die' },
    { de: 'Opa', en: 'grandpa', type: 'noun', level: 1, gender: 'der' },
    { de: 'Baby', en: 'baby', type: 'noun', level: 1, gender: 'das' },
  ],

  // Food and drinks
  food: [
    { de: 'Essen', en: 'food', type: 'noun', level: 1, gender: 'das' },
    { de: 'Brot', en: 'bread', type: 'noun', level: 1, gender: 'das' },
    { de: 'Wasser', en: 'water', type: 'noun', level: 1, gender: 'das' },
    { de: 'Milch', en: 'milk', type: 'noun', level: 1, gender: 'die' },
    { de: 'Kaffee', en: 'coffee', type: 'noun', level: 1, gender: 'der' },
    { de: 'Tee', en: 'tea', type: 'noun', level: 1, gender: 'der' },
    { de: 'Saft', en: 'juice', type: 'noun', level: 1, gender: 'der' },
    { de: 'Apfel', en: 'apple', type: 'noun', level: 1, gender: 'der' },
    { de: 'Banane', en: 'banana', type: 'noun', level: 1, gender: 'die' },
    { de: 'Orange', en: 'orange', type: 'noun', level: 1, gender: 'die' },
    { de: 'Ei', en: 'egg', type: 'noun', level: 1, gender: 'das' },
    { de: 'Käse', en: 'cheese', type: 'noun', level: 1, gender: 'der' },
    { de: 'Fleisch', en: 'meat', type: 'noun', level: 2, gender: 'das' },
    { de: 'Fisch', en: 'fish', type: 'noun', level: 2, gender: 'der' },
    { de: 'Gemüse', en: 'vegetables', type: 'noun', level: 2, gender: 'das' },
    { de: 'Salat', en: 'salad', type: 'noun', level: 2, gender: 'der' },
    { de: 'Suppe', en: 'soup', type: 'noun', level: 2, gender: 'die' },
    { de: 'Reis', en: 'rice', type: 'noun', level: 2, gender: 'der' },
    { de: 'Nudeln', en: 'noodles', type: 'noun', level: 2, gender: 'die' },
    { de: 'Kuchen', en: 'cake', type: 'noun', level: 2, gender: 'der' },
    { de: 'Schokolade', en: 'chocolate', type: 'noun', level: 2, gender: 'die' },
    { de: 'Eis', en: 'ice cream', type: 'noun', level: 1, gender: 'das' },
    { de: 'Zucker', en: 'sugar', type: 'noun', level: 2, gender: 'der' },
    { de: 'Salz', en: 'salt', type: 'noun', level: 2, gender: 'das' },
  ],

  // Colors
  colors: [
    { de: 'rot', en: 'red', type: 'adjective', level: 1 },
    { de: 'blau', en: 'blue', type: 'adjective', level: 1 },
    { de: 'grün', en: 'green', type: 'adjective', level: 1 },
    { de: 'gelb', en: 'yellow', type: 'adjective', level: 1 },
    { de: 'schwarz', en: 'black', type: 'adjective', level: 1 },
    { de: 'weiß', en: 'white', type: 'adjective', level: 1 },
    { de: 'grau', en: 'gray', type: 'adjective', level: 2 },
    { de: 'braun', en: 'brown', type: 'adjective', level: 2 },
    { de: 'orange', en: 'orange', type: 'adjective', level: 2 },
    { de: 'rosa', en: 'pink', type: 'adjective', level: 2 },
  ],

  // Numbers
  numbers: [
    { de: 'null', en: 'zero', type: 'number', level: 1 },
    { de: 'eins', en: 'one', type: 'number', level: 1 },
    { de: 'zwei', en: 'two', type: 'number', level: 1 },
    { de: 'drei', en: 'three', type: 'number', level: 1 },
    { de: 'vier', en: 'four', type: 'number', level: 1 },
    { de: 'fünf', en: 'five', type: 'number', level: 1 },
    { de: 'sechs', en: 'six', type: 'number', level: 1 },
    { de: 'sieben', en: 'seven', type: 'number', level: 1 },
    { de: 'acht', en: 'eight', type: 'number', level: 1 },
    { de: 'neun', en: 'nine', type: 'number', level: 1 },
    { de: 'zehn', en: 'ten', type: 'number', level: 1 },
  ],

  // Household items
  household: [
    { de: 'Haus', en: 'house', type: 'noun', level: 1, gender: 'das' },
    { de: 'Wohnung', en: 'apartment', type: 'noun', level: 2, gender: 'die' },
    { de: 'Zimmer', en: 'room', type: 'noun', level: 1, gender: 'das' },
    { de: 'Küche', en: 'kitchen', type: 'noun', level: 1, gender: 'die' },
    { de: 'Bad', en: 'bathroom', type: 'noun', level: 1, gender: 'das' },
    { de: 'Schlafzimmer', en: 'bedroom', type: 'noun', level: 2, gender: 'das' },
    { de: 'Wohnzimmer', en: 'living room', type: 'noun', level: 2, gender: 'das' },
    { de: 'Tür', en: 'door', type: 'noun', level: 1, gender: 'die' },
    { de: 'Fenster', en: 'window', type: 'noun', level: 1, gender: 'das' },
    { de: 'Tisch', en: 'table', type: 'noun', level: 1, gender: 'der' },
    { de: 'Stuhl', en: 'chair', type: 'noun', level: 1, gender: 'der' },
    { de: 'Bett', en: 'bed', type: 'noun', level: 1, gender: 'das' },
    { de: 'Sofa', en: 'sofa', type: 'noun', level: 2, gender: 'das' },
    { de: 'Lampe', en: 'lamp', type: 'noun', level: 2, gender: 'die' },
    { de: 'Telefon', en: 'telephone', type: 'noun', level: 1, gender: 'das' },
    { de: 'Computer', en: 'computer', type: 'noun', level: 1, gender: 'der' },
    { de: 'Fernseher', en: 'television', type: 'noun', level: 2, gender: 'der' },
  ],

  // Daily activities & time
  daily: [
    { de: 'Tag', en: 'day', type: 'noun', level: 1, gender: 'der' },
    { de: 'Nacht', en: 'night', type: 'noun', level: 1, gender: 'die' },
    { de: 'Morgen', en: 'morning', type: 'noun', level: 1, gender: 'der' },
    { de: 'Abend', en: 'evening', type: 'noun', level: 1, gender: 'der' },
    { de: 'Stunde', en: 'hour', type: 'noun', level: 2, gender: 'die' },
    { de: 'Minute', en: 'minute', type: 'noun', level: 2, gender: 'die' },
    { de: 'Woche', en: 'week', type: 'noun', level: 2, gender: 'die' },
    { de: 'Monat', en: 'month', type: 'noun', level: 2, gender: 'der' },
    { de: 'Jahr', en: 'year', type: 'noun', level: 1, gender: 'das' },
    { de: 'heute', en: 'today', type: 'adverb', level: 1 },
    { de: 'morgen', en: 'tomorrow', type: 'adverb', level: 2 },
    { de: 'gestern', en: 'yesterday', type: 'adverb', level: 2 },
    { de: 'jetzt', en: 'now', type: 'adverb', level: 1 },
    { de: 'früh', en: 'early', type: 'adjective', level: 2 },
    { de: 'spät', en: 'late', type: 'adjective', level: 2 },
  ],

  // Common adjectives
  adjectives: [
    { de: 'groß', en: 'big/tall', type: 'adjective', level: 1 },
    { de: 'klein', en: 'small', type: 'adjective', level: 1 },
    { de: 'gut', en: 'good', type: 'adjective', level: 1 },
    { de: 'schlecht', en: 'bad', type: 'adjective', level: 2 },
    { de: 'schön', en: 'beautiful', type: 'adjective', level: 1 },
    { de: 'neu', en: 'new', type: 'adjective', level: 1 },
    { de: 'alt', en: 'old', type: 'adjective', level: 1 },
    { de: 'jung', en: 'young', type: 'adjective', level: 1 },
    { de: 'warm', en: 'warm', type: 'adjective', level: 2 },
    { de: 'kalt', en: 'cold', type: 'adjective', level: 2 },
    { de: 'heiß', en: 'hot', type: 'adjective', level: 2 },
    { de: 'schnell', en: 'fast', type: 'adjective', level: 2 },
    { de: 'langsam', en: 'slow', type: 'adjective', level: 2 },
    { de: 'viel', en: 'much/many', type: 'adjective', level: 1 },
    { de: 'wenig', en: 'little/few', type: 'adjective', level: 2 },
    { de: 'lang', en: 'long', type: 'adjective', level: 2 },
    { de: 'kurz', en: 'short', type: 'adjective', level: 2 },
    { de: 'leicht', en: 'easy/light', type: 'adjective', level: 2 },
    { de: 'schwer', en: 'difficult/heavy', type: 'adjective', level: 2 },
    { de: 'teuer', en: 'expensive', type: 'adjective', level: 2 },
    { de: 'billig', en: 'cheap', type: 'adjective', level: 2 },
  ],

  // Common nouns (people, places, things)
  common: [
    { de: 'Mann', en: 'man', type: 'noun', level: 1, gender: 'der' },
    { de: 'Frau', en: 'woman', type: 'noun', level: 1, gender: 'die' },
    { de: 'Mensch', en: 'person/human', type: 'noun', level: 2, gender: 'der' },
    { de: 'Freund', en: 'friend (male)', type: 'noun', level: 1, gender: 'der' },
    { de: 'Freundin', en: 'friend (female)', type: 'noun', level: 1, gender: 'die' },
    { de: 'Lehrer', en: 'teacher (male)', type: 'noun', level: 1, gender: 'der' },
    { de: 'Lehrerin', en: 'teacher (female)', type: 'noun', level: 1, gender: 'die' },
    { de: 'Schüler', en: 'student (male)', type: 'noun', level: 1, gender: 'der' },
    { de: 'Schülerin', en: 'student (female)', type: 'noun', level: 1, gender: 'die' },
    { de: 'Arzt', en: 'doctor (male)', type: 'noun', level: 2, gender: 'der' },
    { de: 'Ärztin', en: 'doctor (female)', type: 'noun', level: 2, gender: 'die' },
    { de: 'Name', en: 'name', type: 'noun', level: 1, gender: 'der' },
    { de: 'Stadt', en: 'city', type: 'noun', level: 1, gender: 'die' },
    { de: 'Land', en: 'country', type: 'noun', level: 1, gender: 'das' },
    { de: 'Straße', en: 'street', type: 'noun', level: 1, gender: 'die' },
    { de: 'Schule', en: 'school', type: 'noun', level: 1, gender: 'die' },
    { de: 'Arbeit', en: 'work', type: 'noun', level: 1, gender: 'die' },
    { de: 'Geld', en: 'money', type: 'noun', level: 1, gender: 'das' },
    { de: 'Auto', en: 'car', type: 'noun', level: 1, gender: 'das' },
    { de: 'Zug', en: 'train', type: 'noun', level: 2, gender: 'der' },
    { de: 'Bus', en: 'bus', type: 'noun', level: 1, gender: 'der' },
    { de: 'Buch', en: 'book', type: 'noun', level: 1, gender: 'das' },
    { de: 'Zeitung', en: 'newspaper', type: 'noun', level: 2, gender: 'die' },
    { de: 'Musik', en: 'music', type: 'noun', level: 1, gender: 'die' },
    { de: 'Hund', en: 'dog', type: 'noun', level: 1, gender: 'der' },
    { de: 'Katze', en: 'cat', type: 'noun', level: 1, gender: 'die' },
    { de: 'Tier', en: 'animal', type: 'noun', level: 1, gender: 'das' },
    { de: 'Wetter', en: 'weather', type: 'noun', level: 2, gender: 'das' },
    { de: 'Sonne', en: 'sun', type: 'noun', level: 1, gender: 'die' },
    { de: 'Regen', en: 'rain', type: 'noun', level: 2, gender: 'der' },
    { de: 'Schnee', en: 'snow', type: 'noun', level: 2, gender: 'der' },
  ],

  // Connecting words and particles
  particles: [
    { de: 'und', en: 'and', type: 'conjunction', level: 1 },
    { de: 'oder', en: 'or', type: 'conjunction', level: 1 },
    { de: 'aber', en: 'but', type: 'conjunction', level: 1 },
    { de: 'auch', en: 'also', type: 'adverb', level: 1 },
    { de: 'nicht', en: 'not', type: 'adverb', level: 1 },
    { de: 'sehr', en: 'very', type: 'adverb', level: 1 },
    { de: 'zu', en: 'to/too', type: 'preposition', level: 1 },
    { de: 'in', en: 'in', type: 'preposition', level: 1 },
    { de: 'auf', en: 'on', type: 'preposition', level: 1 },
    { de: 'mit', en: 'with', type: 'preposition', level: 1 },
    { de: 'von', en: 'from/of', type: 'preposition', level: 2 },
    { de: 'für', en: 'for', type: 'preposition', level: 1 },
    { de: 'bei', en: 'at/with', type: 'preposition', level: 2 },
    { de: 'nach', en: 'after/to', type: 'preposition', level: 2 },
    { de: 'vor', en: 'before/in front of', type: 'preposition', level: 2 },
    { de: 'hier', en: 'here', type: 'adverb', level: 1 },
    { de: 'da', en: 'there', type: 'adverb', level: 1 },
    { de: 'wo', en: 'where', type: 'adverb', level: 1 },
    { de: 'wie', en: 'how', type: 'adverb', level: 1 },
    { de: 'was', en: 'what', type: 'pronoun', level: 1 },
    { de: 'wer', en: 'who', type: 'pronoun', level: 1 },
    { de: 'warum', en: 'why', type: 'adverb', level: 2 },
    { de: 'wann', en: 'when', type: 'adverb', level: 2 },
    { de: 'ja', en: 'yes', type: 'particle', level: 1 },
    { de: 'nein', en: 'no', type: 'particle', level: 1 },
    { de: 'bitte', en: 'please', type: 'particle', level: 1 },
    { de: 'danke', en: 'thank you', type: 'particle', level: 1 },
  ],

  // Articles
  articles: [
    { de: 'der', en: 'the (masculine)', type: 'article', level: 1 },
    { de: 'die', en: 'the (feminine/plural)', type: 'article', level: 1 },
    { de: 'das', en: 'the (neuter)', type: 'article', level: 1 },
    { de: 'ein', en: 'a/an (masculine/neuter)', type: 'article', level: 1 },
    { de: 'eine', en: 'a/an (feminine)', type: 'article', level: 1 },
  ],
};

// Flatten all vocabulary into a single array for easy access
function getAllVocabulary() {
  const allWords = [];
  for (const category in vocabulary) {
    allWords.push(...vocabulary[category]);
  }
  return allWords;
}

// Get words by difficulty level
function getWordsByLevel(level) {
  return getAllVocabulary().filter(word => word.level === level);
}

// Get words by type
function getWordsByType(type) {
  return getAllVocabulary().filter(word => word.type === type);
}

// Get words by category
function getWordsByCategory(category) {
  return vocabulary[category] || [];
}

// No module.exports needed for browser - functions are globally available
