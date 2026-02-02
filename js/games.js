// Hindi Learning App - Games Logic

// Match Game State
let matchGameState = {
    phrases: [],
    selectedHindi: null,
    selectedEnglish: null,
    matchedCount: 0,
    totalPairs: 5
};

// Listen Game State
let listenGameState = {
    currentPhrase: null,
    options: [],
    score: 0,
    totalQuestions: 5,
    currentQuestion: 0,
    answered: false
};

// Picture Game State
let pictureGameState = {
    currentPhrase: null,
    options: [],
    score: 0,
    totalQuestions: 5,
    currentQuestion: 0,
    answered: false
};

// Initialize Match Game
function initMatchGame() {
    matchGameState = {
        phrases: getRandomPhrases(5),
        selectedHindi: null,
        selectedEnglish: null,
        matchedCount: 0,
        totalPairs: 5
    };

    const hindiColumn = document.getElementById('hindi-column');
    const englishColumn = document.getElementById('english-column');

    hindiColumn.innerHTML = '';
    englishColumn.innerHTML = '';

    // Create Hindi items (shuffled)
    const hindiItems = shuffleArray([...matchGameState.phrases]);
    hindiItems.forEach((phrase, index) => {
        const item = document.createElement('div');
        item.className = 'match-item hindi';
        item.dataset.index = matchGameState.phrases.indexOf(phrase);
        item.innerHTML = phrase.hindi;
        item.addEventListener('click', () => selectMatchItem(item, 'hindi'));
        hindiColumn.appendChild(item);
    });

    // Create English items (shuffled differently)
    const englishItems = shuffleArray([...matchGameState.phrases]);
    englishItems.forEach((phrase, index) => {
        const item = document.createElement('div');
        item.className = 'match-item english';
        item.dataset.index = matchGameState.phrases.indexOf(phrase);
        item.innerHTML = phrase.english;
        item.addEventListener('click', () => selectMatchItem(item, 'english'));
        englishColumn.appendChild(item);
    });

    // Update score display
    document.getElementById('match-score').textContent = '0';
    document.getElementById('match-total').textContent = matchGameState.totalPairs;
}

// Handle match item selection
function selectMatchItem(item, type) {
    if (item.classList.contains('matched')) return;

    // Remove previous selection of same type
    const column = type === 'hindi' ? 'hindi-column' : 'english-column';
    document.querySelectorAll(`#${column} .match-item.selected`).forEach(el => {
        el.classList.remove('selected');
    });

    // Select current item
    item.classList.add('selected');

    if (type === 'hindi') {
        matchGameState.selectedHindi = item;
    } else {
        matchGameState.selectedEnglish = item;
    }

    // Check for match if both selected
    if (matchGameState.selectedHindi && matchGameState.selectedEnglish) {
        checkMatch();
    }
}

// Check if selected items match
function checkMatch() {
    const hindiIndex = matchGameState.selectedHindi.dataset.index;
    const englishIndex = matchGameState.selectedEnglish.dataset.index;

    if (hindiIndex === englishIndex) {
        // Match!
        matchGameState.selectedHindi.classList.remove('selected');
        matchGameState.selectedEnglish.classList.remove('selected');
        matchGameState.selectedHindi.classList.add('matched');
        matchGameState.selectedEnglish.classList.add('matched');

        matchGameState.matchedCount++;
        document.getElementById('match-score').textContent = matchGameState.matchedCount;

        // Play success sound effect using speech
        playSuccessSound();

        // Check if game complete
        if (matchGameState.matchedCount === matchGameState.totalPairs) {
            setTimeout(() => {
                const isPerfect = true; // All matches in match game are perfect
                recordGamePlayed(isPerfect);
                addStars(2);
                showCelebration('Match Master!', 'You matched all the words!');
            }, 500);
        }
    } else {
        // No match - shake and reset
        matchGameState.selectedHindi.classList.add('wrong');
        matchGameState.selectedEnglish.classList.add('wrong');

        setTimeout(() => {
            matchGameState.selectedHindi.classList.remove('wrong', 'selected');
            matchGameState.selectedEnglish.classList.remove('wrong', 'selected');
            matchGameState.selectedHindi = null;
            matchGameState.selectedEnglish = null;
        }, 500);
        return;
    }

    matchGameState.selectedHindi = null;
    matchGameState.selectedEnglish = null;
}

// Initialize Listen Game
function initListenGame() {
    listenGameState = {
        currentPhrase: null,
        options: [],
        score: 0,
        totalQuestions: 5,
        currentQuestion: 0,
        answered: false
    };

    document.getElementById('listen-score').textContent = '0';
    document.getElementById('listen-total').textContent = listenGameState.totalQuestions;

    loadNextListenQuestion();
}

// Load next listen question
function loadNextListenQuestion() {
    if (listenGameState.currentQuestion >= listenGameState.totalQuestions) {
        // Game complete
        const isPerfect = listenGameState.score === listenGameState.totalQuestions;
        recordGamePlayed(isPerfect);
        addStars(listenGameState.score >= 3 ? 2 : 1);
        showCelebration('Great Listening!', `You got ${listenGameState.score} out of ${listenGameState.totalQuestions}!`);
        return;
    }

    listenGameState.answered = false;

    // Get random phrases for this question
    const allPhrases = getRandomPhrases(4);
    listenGameState.currentPhrase = allPhrases[0];
    listenGameState.options = shuffleArray(allPhrases);

    // Update UI
    const optionsContainer = document.getElementById('listen-options');
    optionsContainer.innerHTML = '';

    listenGameState.options.forEach((phrase, index) => {
        const option = document.createElement('div');
        option.className = 'listen-option';
        option.innerHTML = `
            <span class="hindi">${phrase.hindi}</span>
            <span class="romanized">${phrase.romanized}</span>
        `;
        option.addEventListener('click', () => checkListenAnswer(index, option));
        optionsContainer.appendChild(option);
    });

    // Auto-play the audio using Hindi text for natural pronunciation
    setTimeout(() => {
        speakHindi(listenGameState.currentPhrase.hindi);
    }, 500);
}

// Handle listen answer
function checkListenAnswer(index, element) {
    if (listenGameState.answered) return;
    listenGameState.answered = true;

    const selectedPhrase = listenGameState.options[index];
    const isCorrect = selectedPhrase.hindi === listenGameState.currentPhrase.hindi;

    if (isCorrect) {
        element.classList.add('correct');
        listenGameState.score++;
        document.getElementById('listen-score').textContent = listenGameState.score;
        playSuccessSound();
    } else {
        element.classList.add('wrong');
        // Show correct answer
        const options = document.querySelectorAll('.listen-option');
        options.forEach((opt, i) => {
            if (listenGameState.options[i].hindi === listenGameState.currentPhrase.hindi) {
                opt.classList.add('correct');
            }
        });
    }

    listenGameState.currentQuestion++;

    // Move to next question after delay
    setTimeout(() => {
        loadNextListenQuestion();
    }, 1500);
}

// Initialize Picture Game
function initPictureGame() {
    pictureGameState = {
        currentPhrase: null,
        options: [],
        score: 0,
        totalQuestions: 5,
        currentQuestion: 0,
        answered: false
    };

    document.getElementById('picture-score').textContent = '0';
    document.getElementById('picture-total').textContent = pictureGameState.totalQuestions;

    loadNextPictureQuestion();
}

// Load next picture question
function loadNextPictureQuestion() {
    if (pictureGameState.currentQuestion >= pictureGameState.totalQuestions) {
        // Game complete
        const isPerfect = pictureGameState.score === pictureGameState.totalQuestions;
        recordGamePlayed(isPerfect);
        addStars(pictureGameState.score >= 3 ? 2 : 1);
        showCelebration('Picture Perfect!', `You got ${pictureGameState.score} out of ${pictureGameState.totalQuestions}!`);
        return;
    }

    pictureGameState.answered = false;

    // Get phrases that have emojis (all our phrases do)
    const allPhrases = getRandomPhrases(4);
    pictureGameState.currentPhrase = allPhrases[0];
    pictureGameState.options = shuffleArray(allPhrases);

    // Update UI
    document.getElementById('picture-display').textContent = pictureGameState.currentPhrase.emoji;
    document.getElementById('picture-hint').textContent = pictureGameState.currentPhrase.english;

    const optionsContainer = document.getElementById('picture-options');
    optionsContainer.innerHTML = '';

    pictureGameState.options.forEach((phrase, index) => {
        const option = document.createElement('div');
        option.className = 'picture-option';
        option.innerHTML = `
            <span class="hindi">${phrase.hindi}</span>
            <span class="romanized">${phrase.romanized}</span>
        `;
        option.addEventListener('click', () => checkPictureAnswer(index, option));
        optionsContainer.appendChild(option);
    });
}

// Handle picture answer
function checkPictureAnswer(index, element) {
    if (pictureGameState.answered) return;
    pictureGameState.answered = true;

    const selectedPhrase = pictureGameState.options[index];
    const isCorrect = selectedPhrase.hindi === pictureGameState.currentPhrase.hindi;

    if (isCorrect) {
        element.classList.add('correct');
        pictureGameState.score++;
        document.getElementById('picture-score').textContent = pictureGameState.score;
        playSuccessSound();
    } else {
        element.classList.add('wrong');
        // Show correct answer
        const options = document.querySelectorAll('.picture-option');
        options.forEach((opt, i) => {
            if (pictureGameState.options[i].hindi === pictureGameState.currentPhrase.hindi) {
                opt.classList.add('correct');
            }
        });
    }

    pictureGameState.currentQuestion++;

    // Move to next question after delay
    setTimeout(() => {
        loadNextPictureQuestion();
    }, 1500);
}

// Play success sound using Web Audio API
function playSuccessSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        // Pleasant success chime
        oscillator.frequency.value = 880; // A5 note
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.15);

        // Second higher note for "ding-ding" effect
        setTimeout(() => {
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            osc2.frequency.value = 1175; // D6 note
            osc2.type = 'sine';
            gain2.gain.value = 0.3;
            osc2.start();
            osc2.stop(audioContext.currentTime + 0.2);
        }, 100);
    } catch (e) {
        console.log('Audio not supported');
    }
}
