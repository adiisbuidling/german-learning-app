// Main app logic for German A1 Proficiency Checker

let currentProgress = null;
let currentPassage = null;

// Initialize the app
function initApp() {
  currentProgress = loadProgress();
  updateStatsDisplay();
  showScreen('welcomeScreen');
}

// Update stats display
function updateStatsDisplay() {
  const stats = getStats(currentProgress);

  document.getElementById('level').textContent = `A1.${stats.currentLevel}`;
  document.getElementById('vocab').textContent = `${stats.vocabularySize} words`;
  document.getElementById('attempts').textContent = stats.totalAttempts;
  document.getElementById('successRate').textContent = `${stats.successRate}%`;
}

// Show specific screen
function showScreen(screenId) {
  const screens = ['welcomeScreen', 'practiceScreen', 'statsScreen'];
  screens.forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(screenId).classList.remove('hidden');
}

// Start practice session
function startPractice() {
  showScreen('practiceScreen');

  // Generate new passage
  const numSentences = currentProgress.currentLevel === 1 ? 3 :
                      currentProgress.currentLevel === 2 ? 4 : 5;

  currentPassage = generatePassage(numSentences, currentProgress.currentLevel, currentProgress.knownWords);

  // Display German text
  document.getElementById('germanText').textContent = currentPassage.germanText;

  // Clear previous input and feedback
  document.getElementById('userTranslation').value = '';
  document.getElementById('feedback').classList.add('hidden');
  document.getElementById('reference').classList.add('hidden');

  // Reset buttons - remove next button and show submit button
  const nextBtn = document.getElementById('nextButton');
  if (nextBtn) nextBtn.remove();

  const submitBtn = document.querySelector('.btn-primary[onclick="submitTranslation()"]');
  if (submitBtn) submitBtn.style.display = '';
}

// Check user's translation
function submitTranslation() {
  const userTranslation = document.getElementById('userTranslation').value.trim();

  if (!userTranslation) {
    alert('Please enter a translation first!');
    return;
  }

  // Check the translation
  const result = checkTranslation(userTranslation, currentPassage.englishText, currentPassage.germanText);

  // Display feedback
  displayFeedback(result);

  // Display reference
  displayReference();

  // Update progress
  const allWords = {};
  currentPassage.sentences.forEach(sentence => {
    Object.assign(allWords, sentence.words);
  });

  const sessionResults = {
    percentage: result.percentage,
    isCorrect: result.isCorrect,
    germanSentence: currentPassage.germanText,
    correctTranslation: currentPassage.englishText,
    words: allWords,
  };

  currentProgress = updateProgress(currentProgress, sessionResults);
  saveProgress(currentProgress);

  // Check for level adjustment
  const stats = getStats(currentProgress);
  const newLevel = adjustDifficulty(currentProgress.currentLevel, stats.recentSuccessRate || stats.successRate);

  if (newLevel !== currentProgress.currentLevel) {
    currentProgress.currentLevel = newLevel;
    saveProgress(currentProgress);

    // Show level change message
    setTimeout(() => {
      if (newLevel > currentProgress.currentLevel) {
        alert(`🎉 Level up! You're now at Level A1.${newLevel}!`);
      } else {
        alert(`📚 Adjusting to Level A1.${newLevel} to help you learn better.`);
      }
    }, 1000);
  }

  // Update stats display
  updateStatsDisplay();

  // Show "Next" button
  showNextButton();
}

// Display feedback
function displayFeedback(result) {
  const feedbackDiv = document.getElementById('feedback');
  feedbackDiv.classList.remove('hidden', 'success', 'partial', 'error');

  if (result.isCorrect) {
    feedbackDiv.classList.add('success');
  } else if (result.isPartiallyCorrect) {
    feedbackDiv.classList.add('partial');
  } else {
    feedbackDiv.classList.add('error');
  }

  // Format message with HTML
  const messageHTML = result.message
    .replace(/\n/g, '<br>')
    .replace(/✓/g, '<strong>✓</strong>')
    .replace(/✗/g, '<strong>✗</strong>')
    .replace(/💡/g, '<strong>💡</strong>')
    .replace(/📖/g, '<strong>📖</strong>');

  feedbackDiv.innerHTML = `<h3>${result.percentage}% Match</h3><p>${messageHTML}</p>`;
}

// Display reference
function displayReference() {
  const referenceDiv = document.getElementById('reference');
  referenceDiv.classList.remove('hidden');

  referenceDiv.innerHTML = `
    <h4>📝 Reference Translation</h4>
    <p><strong>German:</strong> ${currentPassage.germanText}</p>
    <p><strong>English:</strong> ${currentPassage.englishText}</p>
  `;
}

// Show next button
function showNextButton() {
  const buttonGroup = document.querySelector('.button-group');

  // Check if next button already exists
  if (!document.getElementById('nextButton')) {
    const nextButton = document.createElement('button');
    nextButton.id = 'nextButton';
    nextButton.className = 'btn btn-primary';
    nextButton.textContent = 'Next Question →';
    nextButton.onclick = nextQuestion;

    // Insert at the beginning of button group
    buttonGroup.insertBefore(nextButton, buttonGroup.firstChild);
  }

  // Hide submit button
  const submitBtn = buttonGroup.querySelector('.btn-primary:not(#nextButton)');
  if (submitBtn) submitBtn.style.display = 'none';
}

// Next question
function nextQuestion() {
  startPractice();
}

// Skip question
function skipQuestion() {
  if (confirm('Are you sure you want to skip this question? You can try a new one!')) {
    startPractice();
  }
}

// Back to home
function backToHome() {
  showScreen('welcomeScreen');
  updateStatsDisplay();
}

// Show detailed stats
function showStats() {
  showScreen('statsScreen');

  const stats = getStats(currentProgress);
  const statsDiv = document.getElementById('detailedStats');

  let html = `
    <p><strong>Current Level:</strong> A1.${stats.currentLevel}</p>
    <p><strong>Vocabulary Size:</strong> ${stats.vocabularySize} known words</p>
    <p><strong>Total Words Encountered:</strong> ${stats.totalWordsEncountered}</p>
    <p><strong>Total Attempts:</strong> ${stats.totalAttempts}</p>
    <p><strong>Successful Attempts:</strong> ${stats.successfulAttempts}</p>
    <p><strong>Overall Success Rate:</strong> ${stats.successRate}%</p>
  `;

  if (stats.totalAttempts >= 5) {
    html += `<p><strong>Recent Success Rate:</strong> ${stats.recentSuccessRate}%</p>`;
  }

  if (stats.masteredWords.length > 0) {
    html += `<h3>✅ Mastered Words (${stats.masteredWords.length})</h3><ul>`;
    stats.masteredWords.forEach((w, i) => {
      html += `<li>${i + 1}. ${w.word} (${w.english}) - ${w.successRate}% success</li>`;
    });
    html += `</ul>`;
  }

  if (stats.challengingWords.length > 0) {
    html += `<h3>⚠️ Challenging Words</h3><ul>`;
    stats.challengingWords.forEach((w, i) => {
      html += `<li>${i + 1}. ${w.word} (${w.english}) - ${w.successRate}% success (${w.attempts} attempts)</li>`;
    });
    html += `</ul>`;
  }

  if (stats.totalAttempts === 0) {
    html += `<p style="margin-top: 20px; color: #666;"><em>Start practicing to see detailed statistics!</em></p>`;
  }

  statsDiv.innerHTML = html;
}

// Reset progress
function resetProgress() {
  if (confirm('⚠️ Are you sure you want to reset all progress? This cannot be undone!')) {
    currentProgress = window.resetProgress();
    updateStatsDisplay();
    alert('✅ Progress has been reset!');
  }
}

// Initialize app when page loads
window.addEventListener('DOMContentLoaded', initApp);
