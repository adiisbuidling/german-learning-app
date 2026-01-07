// Translation checker - compares user translation with correct translation
// Provides detailed feedback on what was right and what was wrong

// Normalize text for comparison
function normalizeText(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[.,!?;:]/g, '') // Remove punctuation
    .replace(/\s+/g, ' '); // Normalize whitespace
}

// Split text into words
function getWords(text) {
  return normalizeText(text).split(' ').filter(word => word.length > 0);
}

// Calculate similarity percentage using word matching
function calculateSimilarity(userTranslation, correctTranslation) {
  const userWords = getWords(userTranslation);
  const correctWords = getWords(correctTranslation);

  if (correctWords.length === 0) return 0;

  // Count how many correct words the user got
  let matchedWords = 0;
  const userWordsUsed = new Set();

  correctWords.forEach(correctWord => {
    // Find if user has this word (allowing for synonyms)
    const matchIndex = userWords.findIndex((userWord, idx) => {
      return !userWordsUsed.has(idx) && wordsMatch(userWord, correctWord);
    });

    if (matchIndex !== -1) {
      matchedWords++;
      userWordsUsed.add(matchIndex);
    }
  });

  // Calculate percentage based on words matched vs total correct words
  const percentage = Math.round((matchedWords / correctWords.length) * 100);

  return percentage;
}

// Check if two words match (including common synonyms)
function wordsMatch(word1, word2) {
  if (word1 === word2) return true;

  // Common synonyms in English that should be accepted
  const synonyms = {
    'the': ['a', 'an'],
    'a': ['an', 'the'],
    'an': ['a', 'the'],
    'i': ['i\'m'],
    'you': ['you\'re'],
    'it': ['it\'s'],
    'is': ['\'s', 'am', 'are'],
    'am': ['is', '\'m'],
    'are': ['is', '\'re'],
    'drink': ['drinks', 'drinking'],
    'eat': ['eats', 'eating'],
    'go': ['goes', 'going'],
    'play': ['plays', 'playing'],
    'work': ['works', 'working'],
    'live': ['lives', 'living'],
    'cook': ['cooks', 'cooking'],
  };

  // Check if words are synonyms
  if (synonyms[word1] && synonyms[word1].includes(word2)) return true;
  if (synonyms[word2] && synonyms[word2].includes(word1)) return true;

  // Check for verb conjugations (simple heuristic)
  if (word1.endsWith('s') && word1.slice(0, -1) === word2) return true;
  if (word2.endsWith('s') && word2.slice(0, -1) === word1) return true;

  return false;
}

// Get detailed feedback on the translation
function getDetailedFeedback(userTranslation, correctTranslation, germanSentence) {
  const userWords = getWords(userTranslation);
  const correctWords = getWords(correctTranslation);

  const matchedWords = [];
  const missedWords = [];
  const extraWords = [];
  const userWordsUsed = new Set();

  // Find matched and missed words
  correctWords.forEach(correctWord => {
    const matchIndex = userWords.findIndex((userWord, idx) => {
      return !userWordsUsed.has(idx) && wordsMatch(userWord, correctWord);
    });

    if (matchIndex !== -1) {
      matchedWords.push(correctWord);
      userWordsUsed.add(matchIndex);
    } else {
      missedWords.push(correctWord);
    }
  });

  // Find extra words the user added
  userWords.forEach((userWord, idx) => {
    if (!userWordsUsed.has(idx)) {
      extraWords.push(userWord);
    }
  });

  const percentage = calculateSimilarity(userTranslation, correctTranslation);

  return {
    percentage,
    matchedWords,
    missedWords,
    extraWords,
    isCorrect: percentage >= 80, // Consider 80% or more as correct
    isPartiallyCorrect: percentage >= 50 && percentage < 80,
  };
}

// Generate encouraging feedback message
function getFeedbackMessage(feedback, correctTranslation) {
  const { percentage, matchedWords, missedWords, extraWords, isCorrect, isPartiallyCorrect } = feedback;

  let message = '';

  if (isCorrect) {
    const praises = [
      '🎉 Excellent work!',
      '✨ Perfect!',
      '🌟 Great job!',
      '👏 Well done!',
      '🎊 Fantastic!',
    ];
    message = praises[Math.floor(Math.random() * praises.length)];
    message += ` You got ${percentage}% correct!\n`;

    if (matchedWords.length > 0) {
      message += `\n✓ You correctly translated: ${matchedWords.join(', ')}`;
    }

    if (missedWords.length > 0) {
      message += `\n\nSmall note: The exact translation uses "${missedWords.join(', ')}" but your version works too!`;
    }
  } else if (isPartiallyCorrect) {
    message = `📚 Good effort! You got ${percentage}% correct.\n`;

    if (matchedWords.length > 0) {
      message += `\n✓ Words you got right: ${matchedWords.join(', ')}`;
    }

    if (missedWords.length > 0) {
      message += `\n\n✗ Words you missed: ${missedWords.join(', ')}`;
      message += `\n\n💡 The correct translation is: "${correctTranslation}"`;
    }
  } else {
    message = `💪 Keep trying! You got ${percentage}% correct.\n`;

    if (matchedWords.length > 0) {
      message += `\n✓ Words you got right: ${matchedWords.join(', ')}`;
    }

    message += `\n\n✗ Words you missed: ${missedWords.join(', ')}`;
    message += `\n\n💡 The correct translation is: "${correctTranslation}"`;
    message += `\n\n📖 Take your time to study the words and try again!`;
  }

  return message;
}

// Main function to check translation
function checkTranslation(userTranslation, correctTranslation, germanSentence) {
  if (!userTranslation || userTranslation.trim() === '') {
    return {
      percentage: 0,
      isCorrect: false,
      message: '❌ Please provide a translation.',
      feedback: null,
    };
  }

  const feedback = getDetailedFeedback(userTranslation, correctTranslation, germanSentence);
  const message = getFeedbackMessage(feedback, correctTranslation);

  return {
    ...feedback,
    message,
  };
}

// No module.exports needed for browser - functions are globally available
