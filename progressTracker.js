// Progress tracker using browser localStorage

const STORAGE_KEY = 'germanProgressData';

// Default user state
const defaultUserState = {
  currentLevel: 1,
  totalAttempts: 0,
  successfulAttempts: 0,
  knownWords: [],
  vocabularySize: 0,
  lastSessionDate: null,
  sessionHistory: [],
  wordsEncountered: {},
};

// Load user progress from localStorage
function loadProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.log('Creating new progress...');
  }
  return { ...defaultUserState };
}

// Save user progress to localStorage
function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error.message);
  }
}

// Update progress after a session
function updateProgress(progress, sessionResults) {
  const { percentage, isCorrect, germanSentence, correctTranslation, words } = sessionResults;

  // Update total attempts
  progress.totalAttempts++;

  // Update successful attempts
  if (isCorrect) {
    progress.successfulAttempts++;
  }

  // Track words encountered
  if (words) {
    Object.values(words).forEach(word => {
      const germanWord = word.de;

      if (!progress.wordsEncountered[germanWord]) {
        progress.wordsEncountered[germanWord] = {
          english: word.en,
          attempts: 0,
          successes: 0,
          level: word.level || 1,
        };
      }

      progress.wordsEncountered[germanWord].attempts++;

      // If the user got this sentence correct, mark all words as successful
      if (isCorrect || percentage >= 70) {
        progress.wordsEncountered[germanWord].successes++;

        // If they've successfully used this word 2+ times, consider it known
        if (progress.wordsEncountered[germanWord].successes >= 2 &&
            !progress.knownWords.includes(germanWord)) {
          progress.knownWords.push(germanWord);
        }
      }
    });
  }

  // Update vocabulary size
  progress.vocabularySize = progress.knownWords.length;

  // Add to session history
  progress.sessionHistory.push({
    date: new Date().toISOString(),
    percentage,
    isCorrect,
    level: progress.currentLevel,
    germanSentence,
    correctTranslation,
  });

  // Keep only last 50 sessions in history
  if (progress.sessionHistory.length > 50) {
    progress.sessionHistory = progress.sessionHistory.slice(-50);
  }

  // Update last session date
  progress.lastSessionDate = new Date().toISOString();

  return progress;
}

// Calculate overall success rate
function getSuccessRate(progress) {
  if (progress.totalAttempts === 0) return 0;
  return Math.round((progress.successfulAttempts / progress.totalAttempts) * 100);
}

// Get statistics for display
function getStats(progress) {
  const successRate = getSuccessRate(progress);

  // Calculate recent performance (last 10 attempts)
  const recentSessions = progress.sessionHistory.slice(-10);
  const recentSuccesses = recentSessions.filter(s => s.isCorrect).length;
  const recentSuccessRate = recentSessions.length > 0
    ? Math.round((recentSuccesses / recentSessions.length) * 100)
    : 0;

  // Get most challenging words (low success rate)
  const challengingWords = Object.entries(progress.wordsEncountered)
    .filter(([word, stats]) => stats.attempts >= 2)
    .map(([word, stats]) => ({
      word,
      english: stats.english,
      successRate: Math.round((stats.successes / stats.attempts) * 100),
      attempts: stats.attempts,
    }))
    .sort((a, b) => a.successRate - b.successRate)
    .slice(0, 5);

  // Get mastered words (high success rate)
  const masteredWords = Object.entries(progress.wordsEncountered)
    .filter(([word, stats]) => stats.attempts >= 2 && stats.successes / stats.attempts >= 0.8)
    .map(([word, stats]) => ({
      word,
      english: stats.english,
      successRate: Math.round((stats.successes / stats.attempts) * 100),
    }))
    .sort((a, b) => b.successRate - a.successRate)
    .slice(0, 10);

  return {
    totalAttempts: progress.totalAttempts,
    successfulAttempts: progress.successfulAttempts,
    successRate,
    recentSuccessRate,
    vocabularySize: progress.vocabularySize,
    currentLevel: progress.currentLevel,
    challengingWords,
    masteredWords,
    totalWordsEncountered: Object.keys(progress.wordsEncountered).length,
  };
}

// Reset progress
function resetProgress() {
  const progress = { ...defaultUserState };
  saveProgress(progress);
  return progress;
}

// No module.exports needed for browser - functions are globally available
