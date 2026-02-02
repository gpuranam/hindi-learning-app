// Hindi Learning App - Test Suite
// TDD: Tests written BEFORE implementation

const TestRunner = {
    passed: 0,
    failed: 0,
    results: [],

    assert(condition, testName) {
        if (condition) {
            this.passed++;
            this.results.push({ name: testName, status: 'PASS' });
            console.log(`✅ PASS: ${testName}`);
        } else {
            this.failed++;
            this.results.push({ name: testName, status: 'FAIL' });
            console.error(`❌ FAIL: ${testName}`);
        }
    },

    assertEqual(actual, expected, testName) {
        const condition = actual === expected;
        if (!condition) {
            console.error(`   Expected: ${expected}, Got: ${actual}`);
        }
        this.assert(condition, testName);
    },

    assertGreaterThan(actual, expected, testName) {
        this.assert(actual > expected, testName);
    },

    assertArrayIncludes(array, item, testName) {
        this.assert(array.includes(item), testName);
    },

    assertDefined(value, testName) {
        this.assert(value !== undefined && value !== null, testName);
    },

    assertType(value, type, testName) {
        this.assert(typeof value === type, testName);
    },

    summary() {
        console.log('\n' + '='.repeat(50));
        console.log(`TEST SUMMARY: ${this.passed} passed, ${this.failed} failed`);
        console.log('='.repeat(50));
        return this.failed === 0;
    },

    reset() {
        this.passed = 0;
        this.failed = 0;
        this.results = [];
    }
};

// ===========================================
// TEST SUITE: Sentences Feature
// ===========================================

function runSentenceTests() {
    console.log('\n📝 RUNNING SENTENCE TESTS\n');

    // Test 1: Conversations object exists
    TestRunner.assertDefined(
        typeof conversations !== 'undefined' ? conversations : undefined,
        'conversations object should exist'
    );

    if (typeof conversations === 'undefined') {
        console.error('⚠️ Cannot run remaining tests - conversations not defined');
        return;
    }

    // Test 2: Conversations has required categories
    const requiredCategories = ['withFamily', 'withGrandparents', 'daily', 'polite'];
    requiredCategories.forEach(cat => {
        TestRunner.assertDefined(
            conversations[cat],
            `conversations should have "${cat}" category`
        );
    });

    // Test 3: Each category has name, icon, and sentences array
    Object.keys(conversations).forEach(category => {
        const cat = conversations[category];
        TestRunner.assertDefined(cat.name, `${category} should have name`);
        TestRunner.assertDefined(cat.icon, `${category} should have icon`);
        TestRunner.assertDefined(cat.sentences, `${category} should have sentences array`);
        TestRunner.assert(Array.isArray(cat.sentences), `${category}.sentences should be an array`);
    });

    // Test 4: Each sentence has required fields
    Object.keys(conversations).forEach(category => {
        conversations[category].sentences.forEach((sentence, index) => {
            TestRunner.assertDefined(
                sentence.hindi,
                `${category} sentence ${index} should have hindi`
            );
            TestRunner.assertDefined(
                sentence.romanized,
                `${category} sentence ${index} should have romanized`
            );
            TestRunner.assertDefined(
                sentence.english,
                `${category} sentence ${index} should have english`
            );
            TestRunner.assertDefined(
                sentence.context,
                `${category} sentence ${index} should have context`
            );
            TestRunner.assertDefined(
                sentence.linkedWords,
                `${category} sentence ${index} should have linkedWords`
            );
            TestRunner.assert(
                Array.isArray(sentence.linkedWords),
                `${category} sentence ${index} linkedWords should be array`
            );
        });
    });

    // Test 5: Each sentence has at least one linked word
    Object.keys(conversations).forEach(category => {
        conversations[category].sentences.forEach((sentence, index) => {
            TestRunner.assertGreaterThan(
                sentence.linkedWords.length,
                0,
                `${category} sentence ${index} should have at least one linked word`
            );
        });
    });

    // Test 6: Linked words reference valid categories and words
    const allWords = getAllWordsMap();
    Object.keys(conversations).forEach(category => {
        conversations[category].sentences.forEach((sentence, index) => {
            sentence.linkedWords.forEach(link => {
                TestRunner.assertDefined(
                    link.category,
                    `${category} sentence ${index} linked word should have category`
                );
                TestRunner.assertDefined(
                    link.word,
                    `${category} sentence ${index} linked word should have word`
                );

                // Verify the category exists in lessons
                TestRunner.assertDefined(
                    lessons[link.category],
                    `${category} sentence ${index} links to valid category "${link.category}"`
                );

                // Verify the word exists in that category
                if (lessons[link.category]) {
                    const wordExists = lessons[link.category].phrases.some(
                        p => p.romanized.toLowerCase() === link.word.toLowerCase()
                    );
                    TestRunner.assert(
                        wordExists,
                        `${category} sentence ${index} linked word "${link.word}" exists in ${link.category}`
                    );
                }
            });
        });
    });

    // Test 7: Minimum number of sentences per category
    Object.keys(conversations).forEach(category => {
        TestRunner.assertGreaterThan(
            conversations[category].sentences.length,
            4,
            `${category} should have at least 5 sentences`
        );
    });

    // Test 8: getSentencesByLinkedWord function exists and works
    TestRunner.assertDefined(
        typeof getSentencesByLinkedWord !== 'undefined' ? getSentencesByLinkedWord : undefined,
        'getSentencesByLinkedWord function should exist'
    );

    if (typeof getSentencesByLinkedWord === 'function') {
        const mamaSentences = getSentencesByLinkedWord('family', 'Maa');
        TestRunner.assert(
            Array.isArray(mamaSentences),
            'getSentencesByLinkedWord should return an array'
        );
        TestRunner.assertGreaterThan(
            mamaSentences.length,
            0,
            'getSentencesByLinkedWord("family", "Maa") should return sentences'
        );
    }

    // Test 9: getAllSentences function exists
    TestRunner.assertDefined(
        typeof getAllSentences !== 'undefined' ? getAllSentences : undefined,
        'getAllSentences function should exist'
    );

    if (typeof getAllSentences === 'function') {
        const allSentences = getAllSentences();
        TestRunner.assert(
            Array.isArray(allSentences),
            'getAllSentences should return an array'
        );
        TestRunner.assertGreaterThan(
            allSentences.length,
            15,
            'getAllSentences should return at least 16 sentences total'
        );
    }

    // Test 10: getRandomSentences function exists
    TestRunner.assertDefined(
        typeof getRandomSentences !== 'undefined' ? getRandomSentences : undefined,
        'getRandomSentences function should exist'
    );

    if (typeof getRandomSentences === 'function') {
        const randomSentences = getRandomSentences(3);
        TestRunner.assertEqual(
            randomSentences.length,
            3,
            'getRandomSentences(3) should return 3 sentences'
        );
    }
}

// Helper: Build a map of all words for validation
function getAllWordsMap() {
    const wordMap = {};
    Object.keys(lessons).forEach(category => {
        wordMap[category] = lessons[category].phrases.map(p => p.romanized.toLowerCase());
    });
    return wordMap;
}

// ===========================================
// TEST SUITE: Existing Lessons Integrity
// ===========================================

function runLessonTests() {
    console.log('\n📚 RUNNING LESSON TESTS\n');

    // Test: lessons object exists
    TestRunner.assertDefined(lessons, 'lessons object should exist');

    // Test: All required categories exist
    const requiredCategories = ['greetings', 'family', 'numbers', 'colors', 'food', 'animals'];
    requiredCategories.forEach(cat => {
        TestRunner.assertDefined(lessons[cat], `lessons should have "${cat}" category`);
    });

    // Test: Each category has phrases
    Object.keys(lessons).forEach(category => {
        TestRunner.assertGreaterThan(
            lessons[category].phrases.length,
            0,
            `${category} should have phrases`
        );
    });

    // Test: Each phrase has required fields
    Object.keys(lessons).forEach(category => {
        lessons[category].phrases.forEach((phrase, index) => {
            TestRunner.assertDefined(phrase.hindi, `${category} phrase ${index} has hindi`);
            TestRunner.assertDefined(phrase.romanized, `${category} phrase ${index} has romanized`);
            TestRunner.assertDefined(phrase.english, `${category} phrase ${index} has english`);
            TestRunner.assertDefined(phrase.emoji, `${category} phrase ${index} has emoji`);
        });
    });
}

// ===========================================
// TEST SUITE: Progress System with Sentences
// ===========================================

function runProgressTests() {
    console.log('\n🏆 RUNNING PROGRESS TESTS\n');

    // Test: Progress functions exist
    TestRunner.assertDefined(
        typeof completeSentenceLesson !== 'undefined' ? completeSentenceLesson : undefined,
        'completeSentenceLesson function should exist'
    );

    TestRunner.assertDefined(
        typeof getConversationProgress !== 'undefined' ? getConversationProgress : undefined,
        'getConversationProgress function should exist'
    );
}

// ===========================================
// RUN ALL TESTS
// ===========================================

function runAllTests() {
    TestRunner.reset();
    console.log('🧪 HINDI LEARNING APP - TEST SUITE');
    console.log('='.repeat(50));

    runLessonTests();
    runSentenceTests();
    runProgressTests();

    const allPassed = TestRunner.summary();

    // Return result for build validation
    return allPassed;
}

// Export for use in browser and Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runAllTests, TestRunner };
}
