// Hindi Learning App - Main Application Logic

// Current state
let currentCategory = null;
let currentCardIndex = 0;
let currentPhrases = [];

// Sentence learning state
let currentConversation = null;
let currentSentenceIndex = 0;
let currentSentences = [];

// DOM Elements
const screens = {
    home: document.getElementById('home-screen'),
    flashcard: document.getElementById('flashcard-screen'),
    sentence: document.getElementById('sentence-screen'),
    matchGame: document.getElementById('match-game-screen'),
    listenGame: document.getElementById('listen-game-screen'),
    pictureGame: document.getElementById('picture-game-screen'),
    progress: document.getElementById('progress-screen')
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Update stars display
    updateStarsDisplay();

    // Update category progress indicators
    updateCategoryProgressDisplay();

    // Update conversation progress indicators
    updateConversationProgressDisplay();

    // Setup event listeners
    setupEventListeners();

    // Check for Hindi voice availability
    checkHindiVoice();
}

// Setup all event listeners
function setupEventListeners() {
    // Category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            openLesson(category);
        });
    });

    // Game buttons
    document.querySelectorAll('.game-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const game = btn.dataset.game;
            openGame(game);
        });
    });

    // Progress button
    document.getElementById('show-progress').addEventListener('click', showProgressScreen);

    // Conversation buttons
    document.querySelectorAll('.conversation-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const conversation = btn.dataset.conversation;
            openConversation(conversation);
        });
    });

    // Back buttons
    document.getElementById('back-to-home').addEventListener('click', goHome);
    document.getElementById('back-from-sentence').addEventListener('click', goHome);
    document.getElementById('back-from-match').addEventListener('click', goHome);
    document.getElementById('back-from-listen').addEventListener('click', goHome);
    document.getElementById('back-from-picture').addEventListener('click', goHome);
    document.getElementById('back-from-progress').addEventListener('click', goHome);

    // Flashcard navigation
    document.getElementById('prev-card').addEventListener('click', prevCard);
    document.getElementById('next-card').addEventListener('click', nextCard);
    document.getElementById('play-audio').addEventListener('click', playCurrentAudio);
    document.getElementById('flashcard').addEventListener('click', flipCard);
    document.getElementById('complete-lesson').addEventListener('click', completeCurrentLesson);

    // Sentence navigation
    document.getElementById('prev-sentence').addEventListener('click', prevSentence);
    document.getElementById('next-sentence').addEventListener('click', nextSentence);
    document.getElementById('play-sentence-audio').addEventListener('click', playCurrentSentenceAudio);
    document.getElementById('complete-conversation').addEventListener('click', completeCurrentConversation);

    // Listen game audio button
    document.getElementById('listen-audio').addEventListener('click', () => {
        if (listenGameState.currentPhrase) {
            speakHindi(listenGameState.currentPhrase.hindi); // Use Hindi for natural pronunciation
        }
    });

    // Celebration close
    document.getElementById('celebration-close').addEventListener('click', closeCelebration);
    document.getElementById('badge-close').addEventListener('click', closeBadgeUnlock);

    // Reset progress
    document.getElementById('reset-progress').addEventListener('click', () => {
        if (confirm('Are you sure you want to start fresh? All your stars and badges will be lost!')) {
            resetProgress();
            updateCategoryProgressDisplay();
            showProgressScreen();
        }
    });
}

// Switch screens
function showScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
    });
    screens[screenName].classList.add('active');
}

// Go home
function goHome() {
    showScreen('home');
    updateCategoryProgressDisplay();
    updateConversationProgressDisplay();
}

// Open a lesson
function openLesson(category) {
    currentCategory = category;
    currentCardIndex = 0;
    currentPhrases = lessons[category].phrases;

    // Update lesson title
    document.getElementById('lesson-title').textContent =
        `${lessons[category].icon} ${lessons[category].name}`;

    // Show flashcard screen
    showScreen('flashcard');

    // Update card display
    updateCardDisplay();

    // Reset flip state
    document.getElementById('flashcard').classList.remove('flipped');
}

// Update flashcard display
function updateCardDisplay() {
    const phrase = currentPhrases[currentCardIndex];

    document.getElementById('hindi-text').textContent = phrase.hindi;
    document.getElementById('romanized-text').textContent = phrase.romanized;
    document.getElementById('english-text').textContent = phrase.english;
    document.getElementById('card-counter').textContent =
        `${currentCardIndex + 1} / ${currentPhrases.length}`;

    // Reset flip
    document.getElementById('flashcard').classList.remove('flipped');

    // Update navigation buttons
    document.getElementById('prev-card').disabled = currentCardIndex === 0;
    document.getElementById('next-card').disabled = currentCardIndex === currentPhrases.length - 1;

    // Show complete button on last card
    const completeBtn = document.getElementById('complete-lesson');
    if (currentCardIndex === currentPhrases.length - 1) {
        completeBtn.style.display = 'block';
    } else {
        completeBtn.style.display = 'none';
    }
}

// Flip card
function flipCard(e) {
    // Don't flip if clicking audio button
    if (e.target.classList.contains('audio-btn')) return;

    document.getElementById('flashcard').classList.toggle('flipped');
}

// Navigate cards
function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCardDisplay();
    }
}

function nextCard() {
    if (currentCardIndex < currentPhrases.length - 1) {
        currentCardIndex++;
        updateCardDisplay();
    }
}

// Play audio for current card
function playCurrentAudio() {
    const phrase = currentPhrases[currentCardIndex];
    speakHindi(phrase.hindi); // Use Hindi (Devanagari) for natural pronunciation
}

// Complete current lesson
function completeCurrentLesson() {
    const newBadges = completeLesson(currentCategory);

    // Show celebration
    showCelebration('Lesson Complete!', `You learned ${lessons[currentCategory].name}!`);

    // Show badge if earned
    if (newBadges.length > 0) {
        setTimeout(() => {
            showBadgeUnlock(newBadges[0]);
        }, 2000);
    }
}

// ===========================================
// CONVERSATION / SENTENCE LEARNING
// ===========================================

// Open a conversation lesson
function openConversation(conversationKey) {
    if (!conversations[conversationKey]) return;

    currentConversation = conversationKey;
    currentSentenceIndex = 0;
    currentSentences = conversations[conversationKey].sentences;

    // Update title
    document.getElementById('sentence-title').textContent =
        `${conversations[conversationKey].icon} ${conversations[conversationKey].name}`;

    // Show sentence screen
    showScreen('sentence');

    // Update display
    updateSentenceDisplay();
}

// Update sentence display
function updateSentenceDisplay() {
    const sentence = currentSentences[currentSentenceIndex];

    // Update sentence content
    document.getElementById('sentence-hindi').textContent = sentence.hindi;
    document.getElementById('sentence-romanized').textContent = sentence.romanized;
    document.getElementById('sentence-english').textContent = sentence.english;
    document.getElementById('context-text').textContent = sentence.context;

    // Update counter
    document.getElementById('sentence-counter').textContent =
        `${currentSentenceIndex + 1} / ${currentSentences.length}`;

    // Update navigation buttons
    document.getElementById('prev-sentence').disabled = currentSentenceIndex === 0;
    document.getElementById('next-sentence').disabled = currentSentenceIndex === currentSentences.length - 1;

    // Show complete button on last sentence
    const completeBtn = document.getElementById('complete-conversation');
    if (currentSentenceIndex === currentSentences.length - 1) {
        completeBtn.style.display = 'block';
    } else {
        completeBtn.style.display = 'none';
    }

    // Update linked words
    updateLinkedWordsDisplay(sentence.linkedWords);
}

// Update linked words display
function updateLinkedWordsDisplay(linkedWords) {
    const container = document.getElementById('linked-words');
    container.innerHTML = '';

    linkedWords.forEach(link => {
        const wordDetails = getLinkedWordDetails(link.category, link.word);
        if (wordDetails) {
            const wordEl = document.createElement('div');
            wordEl.className = 'linked-word';
            wordEl.innerHTML = `
                <span class="word-hindi">${wordDetails.hindi}</span>
                <span class="word-english">${wordDetails.english}</span>
            `;
            wordEl.addEventListener('click', () => {
                speakHindi(wordDetails.hindi); // Use Hindi for natural pronunciation
            });
            container.appendChild(wordEl);
        }
    });
}

// Navigate sentences
function prevSentence() {
    if (currentSentenceIndex > 0) {
        currentSentenceIndex--;
        updateSentenceDisplay();
    }
}

function nextSentence() {
    if (currentSentenceIndex < currentSentences.length - 1) {
        currentSentenceIndex++;
        updateSentenceDisplay();
    }
}

// Play current sentence audio
function playCurrentSentenceAudio() {
    const sentence = currentSentences[currentSentenceIndex];
    speakHindi(sentence.hindi); // Use Hindi (Devanagari) for natural pronunciation
}

// Complete current conversation
function completeCurrentConversation() {
    const sentenceCount = currentSentences.length;
    const newBadges = completeSentenceLesson(currentConversation, sentenceCount);

    // Show celebration
    showCelebration('Sentences Learned!', `You learned ${sentenceCount} new sentences!`);

    // Show badge if earned
    if (newBadges.length > 0) {
        setTimeout(() => {
            showBadgeUnlock(newBadges[0]);
        }, 2000);
    }
}

// Update conversation progress display on home screen
function updateConversationProgressDisplay() {
    document.querySelectorAll('.conversation-btn').forEach(btn => {
        const conversation = btn.dataset.conversation;
        const progress = getConversationProgress(conversation);
        const progressEl = btn.querySelector('.conv-progress');

        if (progress.completed) {
            progressEl.textContent = `✅ ⭐${progress.stars}`;
        } else {
            progressEl.textContent = '';
        }
    });
}

// Open a game
function openGame(game) {
    switch (game) {
        case 'match':
            showScreen('matchGame');
            initMatchGame();
            break;
        case 'listen':
            showScreen('listenGame');
            initListenGame();
            break;
        case 'picture':
            showScreen('pictureGame');
            initPictureGame();
            break;
    }
}

// Show progress screen
function showProgressScreen() {
    showScreen('progress');

    // Update progress bar
    const progressPercent = getProgressPercentage();
    document.getElementById('overall-progress').style.width = `${progressPercent}%`;
    document.getElementById('progress-percent').textContent = `${progressPercent}%`;

    // Update stars
    document.getElementById('progress-stars').textContent = currentProgress.totalStars;

    // Update badges
    updateBadgesDisplay();

    // Update category list
    updateCategoryProgressList();
}

// Update badges display
function updateBadgesDisplay() {
    const badgesGrid = document.getElementById('badges-grid');
    badgesGrid.innerHTML = '';

    badges.forEach(badge => {
        const badgeEl = document.createElement('div');
        badgeEl.className = `badge ${isBadgeEarned(badge.id) ? 'earned' : 'locked'}`;
        badgeEl.innerHTML = `
            <span class="badge-icon">${badge.icon}</span>
            <span class="badge-name">${badge.name}</span>
        `;
        badgeEl.title = badge.description;
        badgesGrid.appendChild(badgeEl);
    });
}

// Update category progress list
function updateCategoryProgressList() {
    const list = document.getElementById('category-progress-list');
    list.innerHTML = '';

    // Word categories section
    const wordHeader = document.createElement('h3');
    wordHeader.style.cssText = 'margin-bottom: 15px; color: #555;';
    wordHeader.textContent = 'Word Categories';
    list.appendChild(wordHeader);

    Object.keys(lessons).forEach(category => {
        const lesson = lessons[category];
        const progress = getCategoryProgress(category);

        const item = document.createElement('div');
        item.className = 'category-progress-item';
        item.innerHTML = `
            <span class="icon">${lesson.icon}</span>
            <span class="name">${lesson.name}</span>
            <span class="stars">${progress.completed ? '✅' : '⭕'} ⭐${progress.stars}</span>
        `;
        list.appendChild(item);
    });

    // Conversation categories section
    const convHeader = document.createElement('h3');
    convHeader.style.cssText = 'margin: 20px 0 15px; color: #555; border-top: 2px solid #eee; padding-top: 15px;';
    convHeader.textContent = 'Sentence Categories';
    list.appendChild(convHeader);

    Object.keys(conversations).forEach(convKey => {
        const conv = conversations[convKey];
        const progress = getConversationProgress(convKey);

        const item = document.createElement('div');
        item.className = 'category-progress-item';
        item.innerHTML = `
            <span class="icon">${conv.icon}</span>
            <span class="name">${conv.name}</span>
            <span class="stars">${progress.completed ? '✅' : '⭕'} ⭐${progress.stars}</span>
        `;
        list.appendChild(item);
    });
}

// Update category progress display on home screen
function updateCategoryProgressDisplay() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        const category = btn.dataset.category;
        const progress = getCategoryProgress(category);
        const progressEl = btn.querySelector('.category-progress');

        if (progress.completed) {
            progressEl.textContent = `✅ ⭐${progress.stars}`;
        } else {
            progressEl.textContent = '';
        }
    });
}

// Celebration overlay
function showCelebration(title, message) {
    document.getElementById('celebration-title').textContent = title;
    document.getElementById('celebration-message').textContent = message;
    document.getElementById('celebration').classList.remove('hidden');
}

function closeCelebration() {
    document.getElementById('celebration').classList.add('hidden');
    goHome();
}

// Badge unlock overlay
function showBadgeUnlock(badge) {
    document.getElementById('badge-emoji').textContent = badge.icon;
    document.getElementById('badge-name').textContent = badge.name;
    document.getElementById('badge-unlock').classList.remove('hidden');
}

function closeBadgeUnlock() {
    document.getElementById('badge-unlock').classList.add('hidden');
}

// ===========================================
// HINDI TEXT-TO-SPEECH (Google Translate TTS)
// ===========================================

let currentAudio = null;

function checkHindiVoice() {
    // No longer needed for Google TTS, but kept for compatibility
    console.log('Using Google Translate TTS for natural Hindi pronunciation');
}

/**
 * Speak Hindi text using Google Translate TTS
 * Pass the actual Hindi (Devanagari) text for natural pronunciation
 */
function speakHindi(hindiText) {
    // Stop any currently playing audio
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }

    // Encode the Hindi text for URL
    const encodedText = encodeURIComponent(hindiText);

    // Google Translate TTS URL
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodedText}&tl=hi&client=tw-ob`;

    // Create and play audio
    currentAudio = new Audio(ttsUrl);
    currentAudio.playbackRate = 0.9; // Slightly slower for learning

    currentAudio.play().catch(error => {
        console.warn('Google TTS failed, falling back to Web Speech API:', error);
        // Fallback to Web Speech API if Google TTS fails
        speakHindiFallback(hindiText);
    });
}

/**
 * Fallback to Web Speech API if Google TTS is unavailable
 */
function speakHindiFallback(text) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }
}

// Mascot animation on interactions
function animateMascot() {
    const mascot = document.getElementById('mascot');
    mascot.style.animation = 'none';
    mascot.offsetHeight; // Trigger reflow
    mascot.style.animation = 'bounce 0.5s ease';
}

// Add some fun to button clicks
document.addEventListener('click', (e) => {
    if (e.target.matches('button') || e.target.closest('button')) {
        animateMascot();
    }
});
