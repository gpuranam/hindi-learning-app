// Hindi Learning App - Main Application Logic

// Current state
let currentCategory = null;
let currentCardIndex = 0;
let currentPhrases = [];

// DOM Elements
const screens = {
    home: document.getElementById('home-screen'),
    flashcard: document.getElementById('flashcard-screen'),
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

    // Back buttons
    document.getElementById('back-to-home').addEventListener('click', goHome);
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

    // Listen game audio button
    document.getElementById('listen-audio').addEventListener('click', () => {
        if (listenGameState.currentPhrase) {
            speakHindi(listenGameState.currentPhrase.romanized);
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
    speakHindi(phrase.romanized);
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
    list.innerHTML = '<h3 style="margin-bottom: 15px; color: #555;">Categories</h3>';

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

// Speech synthesis for Hindi
let hindiVoice = null;

function checkHindiVoice() {
    if ('speechSynthesis' in window) {
        // Wait for voices to load
        speechSynthesis.onvoiceschanged = () => {
            const voices = speechSynthesis.getVoices();
            // Try to find Hindi voice
            hindiVoice = voices.find(voice =>
                voice.lang.includes('hi') ||
                voice.name.toLowerCase().includes('hindi')
            );

            // Fallback to any Indian English voice
            if (!hindiVoice) {
                hindiVoice = voices.find(voice =>
                    voice.lang.includes('en-IN') ||
                    voice.name.toLowerCase().includes('india')
                );
            }

            console.log('Hindi voice:', hindiVoice ? hindiVoice.name : 'Using default');
        };

        // Trigger voice loading
        speechSynthesis.getVoices();
    }
}

function speakHindi(text) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        if (hindiVoice) {
            utterance.voice = hindiVoice;
        }

        // Adjust speech parameters for clarity
        utterance.rate = 0.8; // Slower for learning
        utterance.pitch = 1.1;
        utterance.volume = 1;

        // Try setting Hindi language
        utterance.lang = 'hi-IN';

        speechSynthesis.speak(utterance);
    } else {
        console.warn('Speech synthesis not supported');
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
