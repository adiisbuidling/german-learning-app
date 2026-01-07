// Improved passage generator with grammatically correct German sentences

// Conjugation helpers for common verbs (complete A1 level)
const verbConjugations = {
  sein: { ich: 'bin', du: 'bist', er: 'ist', sie: 'ist', es: 'ist', wir: 'sind', ihr: 'seid' },
  haben: { ich: 'habe', du: 'hast', er: 'hat', sie: 'hat', es: 'hat', wir: 'haben', ihr: 'habt' },
  trinken: { ich: 'trinke', du: 'trinkst', er: 'trinkt', sie: 'trinkt', es: 'trinkt', wir: 'trinken', ihr: 'trinkt' },
  essen: { ich: 'esse', du: 'isst', er: 'isst', sie: 'isst', es: 'isst', wir: 'essen', ihr: 'esst' },
  spielen: { ich: 'spiele', du: 'spielst', er: 'spielt', sie: 'spielt', es: 'spielt', wir: 'spielen', ihr: 'spielt' },
  lernen: { ich: 'lerne', du: 'lernst', er: 'lernt', sie: 'lernt', es: 'lernt', wir: 'lernen', ihr: 'lernt' },
  arbeiten: { ich: 'arbeite', du: 'arbeitest', er: 'arbeitet', sie: 'arbeitet', es: 'arbeitet', wir: 'arbeiten', ihr: 'arbeitet' },
  wohnen: { ich: 'wohne', du: 'wohnst', er: 'wohnt', sie: 'wohnt', es: 'wohnt', wir: 'wohnen', ihr: 'wohnt' },
  machen: { ich: 'mache', du: 'machst', er: 'macht', sie: 'macht', es: 'macht', wir: 'machen', ihr: 'macht' },
  kochen: { ich: 'koche', du: 'kochst', er: 'kocht', sie: 'kocht', es: 'kocht', wir: 'kochen', ihr: 'kocht' },
  lesen: { ich: 'lese', du: 'liest', er: 'liest', sie: 'liest', es: 'liest', wir: 'lesen', ihr: 'lest' },
  gehen: { ich: 'gehe', du: 'gehst', er: 'geht', sie: 'geht', es: 'geht', wir: 'gehen', ihr: 'geht' },
  kommen: { ich: 'komme', du: 'kommst', er: 'kommt', sie: 'kommt', es: 'kommt', wir: 'kommen', ihr: 'kommt' },
  schlafen: { ich: 'schlafe', du: 'schläfst', er: 'schläft', sie: 'schläft', es: 'schläft', wir: 'schlafen', ihr: 'schlaft' },
};

// Pre-defined grammatically correct sentence templates
const sentenceTemplates = {
  level1: [
    // Simple subject + verb sentences
    { de: 'Ich trinke Wasser', en: 'I drink water' },
    { de: 'Ich esse Brot', en: 'I eat bread' },
    { de: 'Du trinkst Kaffee', en: 'You drink coffee' },
    { de: 'Er spielt', en: 'He plays' },
    { de: 'Sie lernt', en: 'She learns' },
    { de: 'Wir essen', en: 'We eat' },

    // Simple is/are sentences
    { de: 'Das ist Anna', en: 'That is Anna' },
    { de: 'Das ist gut', en: 'That is good' },
    { de: 'Er ist alt', en: 'He is old' },
    { de: 'Sie ist jung', en: 'She is young' },
    { de: 'Es ist warm', en: 'It is warm' },
    { de: 'Wir sind hier', en: 'We are here' },

    // Simple have sentences
    { de: 'Ich habe Zeit', en: 'I have time' },
    { de: 'Du hast Geld', en: 'You have money' },
    { de: 'Er hat Hunger', en: 'He is hungry' },

    // Simple object sentences
    { de: 'Der Apfel ist rot', en: 'The apple is red' },
    { de: 'Die Banane ist gelb', en: 'The banana is yellow' },
    { de: 'Das Buch ist neu', en: 'The book is new' },
    { de: 'Der Hund ist groß', en: 'The dog is big' },
    { de: 'Die Katze ist klein', en: 'The cat is small' },
  ],

  level2: [
    // Subject + verb + object
    { de: 'Ich trinke den Kaffee', en: 'I drink the coffee' },
    { de: 'Du isst das Brot', en: 'You eat the bread' },
    { de: 'Er liest ein Buch', en: 'He reads a book' },
    { de: 'Sie kocht die Suppe', en: 'She cooks the soup' },
    { de: 'Wir trinken Wasser', en: 'We drink water' },

    // Adjective + noun sentences
    { de: 'Der Kaffee ist warm', en: 'The coffee is warm' },
    { de: 'Das Wasser ist kalt', en: 'The water is cold' },
    { de: 'Die Katze ist schwarz', en: 'The cat is black' },
    { de: 'Der Hund ist braun', en: 'The dog is brown' },
    { de: 'Das Auto ist neu', en: 'The car is new' },

    // Simple sentences with adjectives
    { de: 'Ich esse gern Brot', en: 'I like to eat bread' },
    { de: 'Der kleine Hund spielt', en: 'The small dog plays' },
    { de: 'Die große Katze schläft', en: 'The big cat sleeps' },
  ],

  level3: [
    // Possessive + noun + verb
    { de: 'Meine Mutter kocht', en: 'My mother cooks' },
    { de: 'Mein Vater arbeitet', en: 'My father works' },
    { de: 'Dein Bruder spielt', en: 'Your brother plays' },
    { de: 'Meine Schwester liest', en: 'My sister reads' },

    // Possessive + noun + verb + object
    { de: 'Meine Mutter kocht Suppe', en: 'My mother cooks soup' },
    { de: 'Mein Vater trinkt Kaffee', en: 'My father drinks coffee' },
    { de: 'Mein Bruder isst Brot', en: 'My brother eats bread' },
    { de: 'Meine Schwester liest ein Buch', en: 'My sister reads a book' },

    // More complex sentences
    { de: 'Der Lehrer arbeitet heute', en: 'The teacher works today' },
    { de: 'Die Schülerin lernt gut', en: 'The student learns well' },
    { de: 'Ich habe einen Hund', en: 'I have a dog' },
    { de: 'Wir essen gern Kuchen', en: 'We like to eat cake' },
  ],

  level4: [
    // Compound sentences with "und"
    { de: 'Ich trinke Kaffee und du trinkst Tee', en: 'I drink coffee and you drink tea' },
    { de: 'Er isst Brot und sie isst Kuchen', en: 'He eats bread and she eats cake' },
    { de: 'Meine Mutter kocht und mein Vater arbeitet', en: 'My mother cooks and my father works' },

    // Longer sentences
    { de: 'Der kleine Hund spielt im Garten', en: 'The small dog plays in the garden' },
    { de: 'Ich lese gern ein gutes Buch', en: 'I like to read a good book' },
    { de: 'Meine Schwester trinkt warmen Kaffee', en: 'My sister drinks warm coffee' },
    { de: 'Wir essen heute Brot und Käse', en: 'We eat bread and cheese today' },
  ],
};

// Get random element from array
function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate a single sentence based on level
function generateSentence(level, knownWords = []) {
  // Get appropriate templates for the level
  const levelKey = `level${Math.min(level, 4)}`;
  const templates = sentenceTemplates[levelKey];

  if (!templates || templates.length === 0) {
    // Fallback to level 1
    return getRandom(sentenceTemplates.level1);
  }

  // Select a random sentence from the appropriate level
  const sentence = getRandom(templates);

  return {
    german: sentence.de,
    english: sentence.en,
    level: level,
    words: extractWords(sentence.de, sentence.en),
  };
}

// Extract individual words from a sentence for tracking
function extractWords(germanSentence, englishSentence) {
  const germanWords = germanSentence.replace(/[.,!?]/g, '').split(' ');
  const englishWords = englishSentence.replace(/[.,!?]/g, '').split(' ');

  const words = {};

  // Create a simple mapping (this is approximate)
  germanWords.forEach((word, idx) => {
    if (word && word.length > 0) {
      words[word] = {
        de: word,
        en: englishWords[Math.min(idx, englishWords.length - 1)] || word,
        level: 1,
      };
    }
  });

  return words;
}

// Generate a passage (multiple sentences)
function generatePassage(numSentences, level, knownWords = []) {
  const sentences = [];

  for (let i = 0; i < numSentences; i++) {
    sentences.push(generateSentence(level, knownWords));
  }

  return {
    sentences,
    germanText: sentences.map(s => s.german).join('. ') + '.',
    englishText: sentences.map(s => s.english).join('. ') + '.',
    level,
  };
}

// Determine next difficulty level based on performance
function adjustDifficulty(currentLevel, percentCorrect) {
  // If they get 80% or more correct, increase difficulty
  if (percentCorrect >= 80 && currentLevel < 4) {
    return currentLevel + 1;
  }
  // If they get less than 50% correct, decrease difficulty
  if (percentCorrect < 50 && currentLevel > 1) {
    return currentLevel - 1;
  }
  // Otherwise keep same level
  return currentLevel;
}

// No module.exports needed for browser - functions are globally available
