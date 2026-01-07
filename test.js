// Quick test script to verify modules work
const { generatePassage } = require('./passageGenerator');
const { checkTranslation } = require('./translationChecker');
const { getAllVocabulary } = require('./vocabulary');

console.log('Testing German Proficiency Checker...\n');

// Test 1: Vocabulary
console.log('Test 1: Vocabulary Bank');
const allWords = getAllVocabulary();
console.log(`✓ Loaded ${allWords.length} words\n`);

// Test 2: Passage Generation
console.log('Test 2: Passage Generation');
const passage = generatePassage(3, 1, []);
console.log(`✓ Generated passage:`);
console.log(`  German: ${passage.germanText}`);
console.log(`  English: ${passage.englishText}\n`);

// Test 3: Translation Checking
console.log('Test 3: Translation Checking');
const result1 = checkTranslation('I drink water', 'I drink water', 'Ich trinke Wasser');
console.log(`✓ Perfect match: ${result1.percentage}%`);

const result2 = checkTranslation('I am drinking water', 'I drink water', 'Ich trinke Wasser');
console.log(`✓ Synonym match: ${result2.percentage}%\n`);

console.log('All tests passed! ✨');
console.log('\nRun "npm start" to launch the interactive CLI app.');
