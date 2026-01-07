// Demo mode - simulates a practice session without interactive input
const chalk = require('chalk');
const { generatePassage } = require('./passageGenerator');
const { checkTranslation } = require('./translationChecker');
const { loadProgress, saveProgress, updateProgress, getStats } = require('./progressTracker');

console.clear();
console.log(chalk.bold.blue('\n╔════════════════════════════════════════════════╗'));
console.log(chalk.bold.blue('║   German A1 Proficiency Checker - DEMO        ║'));
console.log(chalk.bold.blue('╚════════════════════════════════════════════════╝\n'));

// Load progress
let progress = loadProgress();
const stats = getStats(progress);

console.log(chalk.bold.cyan('📊 Your Current Progress:'));
console.log(chalk.gray('─'.repeat(50)));
console.log(chalk.white(`Level: ${chalk.bold.yellow(`A1.${stats.currentLevel}`)}`));
console.log(chalk.white(`Vocabulary Size: ${chalk.bold.green(stats.vocabularySize)} words`));
console.log(chalk.white(`Total Attempts: ${stats.totalAttempts}`));
console.log(chalk.white(`Success Rate: ${chalk.bold.green(stats.successRate + '%')}`));
console.log(chalk.gray('─'.repeat(50)));

// Generate a practice passage
console.log(chalk.bold.cyan('\n📖 Practice Session:\n'));
const numSentences = 3;
const passage = generatePassage(numSentences, progress.currentLevel, progress.knownWords);

console.log(chalk.bold.yellow('Translate this German passage to English:\n'));
console.log(chalk.bold.white(passage.germanText));
console.log(chalk.gray('\n(In the real app, you would type your translation here)\n'));

// Simulate different user responses
const exampleTranslations = [
  passage.englishText, // Perfect translation
  passage.englishText.replace(/\./g, ''), // Without punctuation
  passage.englishText.split(' ').slice(0, -2).join(' '), // Partial translation
];

// Pick the first one (perfect) for demo
const userTranslation = exampleTranslations[0];

console.log(chalk.cyan('Example translation: ') + chalk.white(userTranslation));

// Check translation
const result = checkTranslation(userTranslation, passage.englishText, passage.germanText);

// Display feedback
console.log(chalk.gray('\n' + '─'.repeat(50)));
console.log(result.message);
console.log(chalk.gray('─'.repeat(50)));

console.log(chalk.bold.white('\n📝 Reference:'));
console.log(chalk.gray(`German:  ${passage.germanText}`));
console.log(chalk.gray(`English: ${passage.englishText}`));

// Update progress
const allWords = {};
passage.sentences.forEach(sentence => {
  Object.assign(allWords, sentence.words);
});

const sessionResults = {
  percentage: result.percentage,
  isCorrect: result.isCorrect,
  germanSentence: passage.germanText,
  correctTranslation: passage.englishText,
  words: allWords,
};

progress = updateProgress(progress, sessionResults);
saveProgress(progress);

// Show updated stats
const newStats = getStats(progress);
console.log(chalk.bold.cyan('\n📊 Updated Progress:'));
console.log(chalk.gray('─'.repeat(50)));
console.log(chalk.white(`Vocabulary Size: ${chalk.bold.green(newStats.vocabularySize)} words (+${newStats.vocabularySize - stats.vocabularySize})`));
console.log(chalk.white(`Total Attempts: ${newStats.totalAttempts}`));
console.log(chalk.white(`Success Rate: ${chalk.bold.green(newStats.successRate + '%')}`));
console.log(chalk.gray('─'.repeat(50)));

console.log(chalk.bold.blue('\n✨ Demo complete! To use the interactive app, run: npm start\n'));
console.log(chalk.gray('Note: Run this in your own terminal (not through Claude Code) for best experience.\n'));
