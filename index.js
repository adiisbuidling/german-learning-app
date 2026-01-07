const prompt = require('prompt-sync')({ sigint: true });
const chalk = require('chalk');
const { generatePassage, adjustDifficulty } = require('./passageGenerator');
const { checkTranslation } = require('./translationChecker');
const {
  loadProgress,
  saveProgress,
  updateProgress,
  getStats,
  resetProgress,
} = require('./progressTracker');

// Display welcome message
function displayWelcome() {
  console.clear();
  console.log(chalk.bold.blue('\n╔════════════════════════════════════════════════╗'));
  console.log(chalk.bold.blue('║   Welcome to German A1 Proficiency Checker!   ║'));
  console.log(chalk.bold.blue('╔════════════════════════════════════════════════╗\n'));
  console.log(chalk.gray('Learn German by translating simple passages.\n'));
}

// Display user stats
function displayStats(stats) {
  console.log(chalk.bold.cyan('\n📊 Your Progress:'));
  console.log(chalk.gray('─'.repeat(50)));
  console.log(chalk.white(`Level: ${chalk.bold.yellow(`A1.${stats.currentLevel}`)}`));
  console.log(chalk.white(`Vocabulary Size: ${chalk.bold.green(stats.vocabularySize)} words`));
  console.log(chalk.white(`Total Attempts: ${stats.totalAttempts}`));
  console.log(chalk.white(`Success Rate: ${chalk.bold.green(stats.successRate + '%')}`));

  if (stats.totalAttempts >= 10) {
    console.log(chalk.white(`Recent Success Rate (last 10): ${chalk.bold.yellow(stats.recentSuccessRate + '%')}`));
  }

  if (stats.masteredWords.length > 0) {
    console.log(chalk.white(`\n✨ Words you've mastered: ${stats.masteredWords.length}`));
  }

  if (stats.challengingWords.length > 0 && stats.totalAttempts >= 5) {
    console.log(chalk.yellow(`\n🎯 Words to practice:`));
    stats.challengingWords.slice(0, 3).forEach(w => {
      console.log(chalk.gray(`   • ${w.word} (${w.english}) - ${w.successRate}% success rate`));
    });
  }

  console.log(chalk.gray('─'.repeat(50)));
}

// Display main menu
function displayMenu() {
  console.log(chalk.bold.white('\n📚 Menu:'));
  console.log(chalk.white('  1. Start Practice Session'));
  console.log(chalk.white('  2. View Detailed Stats'));
  console.log(chalk.white('  3. Reset Progress'));
  console.log(chalk.white('  4. Exit'));
  console.log();
}

// Display detailed stats
function displayDetailedStats(stats) {
  console.clear();
  console.log(chalk.bold.cyan('\n📈 Detailed Statistics\n'));
  console.log(chalk.gray('─'.repeat(50)));

  console.log(chalk.white(`Current Level: ${chalk.bold.yellow(`A1.${stats.currentLevel}`)}`));
  console.log(chalk.white(`Total Vocabulary: ${chalk.bold.green(stats.vocabularySize)} known words`));
  console.log(chalk.white(`Total Words Encountered: ${stats.totalWordsEncountered}`));
  console.log(chalk.white(`Total Attempts: ${stats.totalAttempts}`));
  console.log(chalk.white(`Successful Attempts: ${stats.successfulAttempts}`));
  console.log(chalk.white(`Overall Success Rate: ${chalk.bold.green(stats.successRate + '%')}`));

  if (stats.totalAttempts >= 5) {
    console.log(chalk.white(`Recent Success Rate: ${chalk.bold.yellow(stats.recentSuccessRate + '%')}`));
  }

  if (stats.masteredWords.length > 0) {
    console.log(chalk.bold.green(`\n✅ Mastered Words (${stats.masteredWords.length}):`));
    stats.masteredWords.forEach((w, i) => {
      console.log(chalk.gray(`   ${i + 1}. ${w.word} (${w.english}) - ${w.successRate}% success`));
    });
  }

  if (stats.challengingWords.length > 0) {
    console.log(chalk.bold.yellow(`\n⚠️  Challenging Words:`));
    stats.challengingWords.forEach((w, i) => {
      console.log(chalk.gray(`   ${i + 1}. ${w.word} (${w.english}) - ${w.successRate}% success (${w.attempts} attempts)`));
    });
  }

  console.log(chalk.gray('\n' + '─'.repeat(50)));
}

// Practice session
function practiceSession(progress) {
  console.clear();
  console.log(chalk.bold.cyan('\n📖 Practice Session Started!\n'));

  // Determine number of sentences based on level
  const numSentences = progress.currentLevel === 1 ? 3 : progress.currentLevel === 2 ? 4 : 5;

  // Generate passage
  const passage = generatePassage(numSentences, progress.currentLevel, progress.knownWords);

  console.log(chalk.bold.yellow('Translate this German passage to English:\n'));
  console.log(chalk.bold.white(passage.germanText));
  console.log(chalk.gray('\n(Type your English translation below)\n'));

  // Get user input
  const userTranslation = prompt(chalk.cyan('Your translation: '));

  if (!userTranslation || userTranslation.trim() === '') {
    console.log(chalk.red('\n❌ No translation provided. Try again!\n'));
    prompt(chalk.gray('Press Enter to continue...'));
    return progress;
  }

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
  const sessionResults = {
    percentage: result.percentage,
    isCorrect: result.isCorrect,
    germanSentence: passage.germanText,
    correctTranslation: passage.englishText,
    words: passage.sentences.length > 0 ? passage.sentences[0].words : {},
  };

  // Collect all words from all sentences
  const allWords = {};
  passage.sentences.forEach(sentence => {
    Object.assign(allWords, sentence.words);
  });
  sessionResults.words = allWords;

  progress = updateProgress(progress, sessionResults);

  // Adjust difficulty based on recent performance
  const stats = getStats(progress);
  const newLevel = adjustDifficulty(progress.currentLevel, stats.recentSuccessRate || stats.successRate);

  if (newLevel > progress.currentLevel) {
    console.log(chalk.bold.green(`\n🎉 Level up! You're now at Level A1.${newLevel}!`));
    progress.currentLevel = newLevel;
  } else if (newLevel < progress.currentLevel) {
    console.log(chalk.bold.yellow(`\n📚 Adjusting difficulty to help you learn better (Level A1.${newLevel})`));
    progress.currentLevel = newLevel;
  }

  // Save progress
  saveProgress(progress);

  console.log();
  prompt(chalk.gray('Press Enter to continue...'));

  return progress;
}

// Main application loop
function main() {
  let progress = loadProgress();
  let running = true;

  while (running) {
    displayWelcome();

    const stats = getStats(progress);
    displayStats(stats);
    displayMenu();

    const choice = prompt(chalk.cyan('Choose an option (1-4): '));

    switch (choice) {
      case '1':
        progress = practiceSession(progress);
        break;

      case '2':
        displayDetailedStats(stats);
        prompt(chalk.gray('\nPress Enter to return to menu...'));
        break;

      case '3':
        console.log(chalk.yellow('\n⚠️  Are you sure you want to reset all progress? (yes/no)'));
        const confirm = prompt(chalk.cyan('> '));
        if (confirm.toLowerCase() === 'yes') {
          progress = resetProgress();
          console.log(chalk.green('\n✅ Progress reset successfully!'));
          prompt(chalk.gray('Press Enter to continue...'));
        }
        break;

      case '4':
        console.log(chalk.bold.blue('\n👋 Thanks for learning German! Auf Wiedersehen!\n'));
        running = false;
        break;

      default:
        console.log(chalk.red('\n❌ Invalid option. Please choose 1-4.'));
        prompt(chalk.gray('Press Enter to continue...'));
    }
  }
}

// Start the application
main();
