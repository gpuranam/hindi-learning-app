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
    progress: document.getElementById('progress-screen'),
    feedback: document.getElementById('feedback-screen')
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

    // Unlock audio on iOS (requires user gesture)
    unlockAudioForIOS();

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
    document.getElementById('back-from-feedback').addEventListener('click', goHome);

    // Feedback
    document.getElementById('show-feedback').addEventListener('click', showFeedbackScreen);
    document.getElementById('mic-btn').addEventListener('click', toggleVoiceRecording);
    document.getElementById('submit-feedback').addEventListener('click', submitFeedback);
    document.getElementById('feedback-text').addEventListener('input', updateSubmitButton);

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
// HINDI TEXT-TO-SPEECH (Multi-platform support)
// ===========================================

let currentAudio = null;
let hindiVoice = null;
let isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
let isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

function checkHindiVoice() {
    // Load voices for Web Speech API (needed for Safari/iOS)
    if ('speechSynthesis' in window) {
        const loadVoices = () => {
            const voices = speechSynthesis.getVoices();
            // Try to find Hindi voice
            hindiVoice = voices.find(voice =>
                voice.lang.includes('hi') ||
                voice.name.toLowerCase().includes('hindi')
            );
            // Fallback to Indian English
            if (!hindiVoice) {
                hindiVoice = voices.find(voice =>
                    voice.lang.includes('en-IN') ||
                    voice.name.toLowerCase().includes('india')
                );
            }
            console.log('Hindi voice:', hindiVoice ? hindiVoice.name : 'Using default');
        };

        // Chrome loads voices async, Safari has them immediately
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = loadVoices;
        }
        loadVoices();
    }

    console.log('TTS Mode:', (isSafari || isIOS) ? 'Web Speech API (Safari/iOS)' : 'Google Translate TTS');
}

/**
 * Speak Hindi text - uses best method for each platform
 * Safari/iOS: Web Speech API (Google TTS blocked by CORS)
 * Chrome/Others: Google Translate TTS (more natural)
 */
function speakHindi(hindiText) {
    // Stop any currently playing audio
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }

    // Safari/iOS: Use Web Speech API (Google TTS is blocked)
    if (isSafari || isIOS) {
        speakWithWebSpeech(hindiText);
        return;
    }

    // Chrome/Others: Try Google Translate TTS first (sounds more natural)
    const encodedText = encodeURIComponent(hindiText);
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodedText}&tl=hi&client=tw-ob`;

    currentAudio = new Audio(ttsUrl);
    currentAudio.playbackRate = 0.9;

    currentAudio.play().catch(error => {
        console.warn('Google TTS failed, using Web Speech API:', error);
        speakWithWebSpeech(hindiText);
    });
}

/**
 * Speak using Web Speech API (works on Safari/iOS)
 */
function speakWithWebSpeech(text) {
    if (!('speechSynthesis' in window)) {
        console.warn('Speech synthesis not supported');
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);

    if (hindiVoice) {
        utterance.voice = hindiVoice;
    }

    utterance.lang = 'hi-IN';
    utterance.rate = 0.85; // Slower for learning
    utterance.pitch = 1.0;

    // iOS sometimes needs a small delay
    setTimeout(() => {
        speechSynthesis.speak(utterance);
    }, 10);
}

/**
 * Unlock audio playback on iOS
 * iOS requires a user gesture before audio/speech can play
 */
let audioUnlocked = false;
function unlockAudioForIOS() {
    if (audioUnlocked) return;

    const unlock = () => {
        if (audioUnlocked) return;

        // Create silent audio context to unlock Web Audio
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const buffer = audioCtx.createBuffer(1, 1, 22050);
            const source = audioCtx.createBufferSource();
            source.buffer = buffer;
            source.connect(audioCtx.destination);
            source.start(0);
            audioCtx.resume();
        } catch (e) {}

        // Trigger speech synthesis to unlock it
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance('');
            utterance.volume = 0;
            speechSynthesis.speak(utterance);
        }

        audioUnlocked = true;
        console.log('Audio unlocked for iOS');

        // Remove listeners after unlock
        document.removeEventListener('touchstart', unlock);
        document.removeEventListener('click', unlock);
    };

    document.addEventListener('touchstart', unlock, { once: true });
    document.addEventListener('click', unlock, { once: true });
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

// ===========================================
// FEEDBACK SYSTEM
// ===========================================

// IMPORTANT: Replace this with your Formspree form ID
// Create a free form at https://formspree.io and paste the form ID here
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

let recognition = null;
let isRecording = false;

// Show feedback screen
function showFeedbackScreen() {
    showScreen('feedback');
    resetFeedbackForm();
}

// Reset feedback form
function resetFeedbackForm() {
    document.getElementById('feedback-text').value = '';
    document.getElementById('feedback-status').textContent = '';
    document.getElementById('feedback-status').className = 'feedback-status';
    document.getElementById('recording-status').textContent = '';
    document.getElementById('submit-feedback').disabled = true;

    const micBtn = document.getElementById('mic-btn');
    micBtn.classList.remove('recording');
    micBtn.querySelector('.mic-text').textContent = 'Tap to Speak';
}

// Update submit button state
function updateSubmitButton() {
    const feedbackText = document.getElementById('feedback-text').value.trim();
    document.getElementById('submit-feedback').disabled = feedbackText.length === 0;
}

// Toggle voice recording
function toggleVoiceRecording() {
    if (isRecording) {
        stopRecording();
    } else {
        startRecording();
    }
}

// Start voice recording
function startRecording() {
    // Check for speech recognition support
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        document.getElementById('recording-status').textContent =
            'Voice input not supported. Please type your feedback.';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US'; // Feedback in English

    const micBtn = document.getElementById('mic-btn');
    const feedbackText = document.getElementById('feedback-text');
    const recordingStatus = document.getElementById('recording-status');

    recognition.onstart = () => {
        isRecording = true;
        micBtn.classList.add('recording');
        micBtn.querySelector('.mic-text').textContent = 'Tap to Stop';
        recordingStatus.textContent = '🔴 Listening...';
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
        }
        feedbackText.value = transcript;
        updateSubmitButton();
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
            recordingStatus.textContent = 'Microphone access denied. Please allow mic access.';
        } else {
            recordingStatus.textContent = 'Error: ' + event.error;
        }
        stopRecording();
    };

    recognition.onend = () => {
        if (isRecording) {
            // Restart if still supposed to be recording
            recognition.start();
        }
    };

    try {
        recognition.start();
    } catch (e) {
        recordingStatus.textContent = 'Could not start voice input.';
    }
}

// Stop voice recording
function stopRecording() {
    isRecording = false;

    if (recognition) {
        recognition.stop();
        recognition = null;
    }

    const micBtn = document.getElementById('mic-btn');
    micBtn.classList.remove('recording');
    micBtn.querySelector('.mic-text').textContent = 'Tap to Speak';
    document.getElementById('recording-status').textContent = '';
}

// Submit feedback
async function submitFeedback() {
    const feedbackText = document.getElementById('feedback-text').value.trim();
    const statusEl = document.getElementById('feedback-status');
    const submitBtn = document.getElementById('submit-feedback');

    if (!feedbackText) {
        statusEl.textContent = 'Please enter your feedback first.';
        statusEl.className = 'feedback-status error';
        return;
    }

    // Stop recording if active
    if (isRecording) {
        stopRecording();
    }

    submitBtn.disabled = true;
    statusEl.textContent = 'Sending...';
    statusEl.className = 'feedback-status';

    const feedbackData = {
        feedback: feedbackText,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        appVersion: '1.0',
        totalStars: currentProgress.totalStars,
        lessonsCompleted: currentProgress.lessonsCompleted
    };

    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(feedbackData)
        });

        if (response.ok) {
            statusEl.textContent = '✅ Thank you for your feedback!';
            statusEl.className = 'feedback-status success';
            document.getElementById('feedback-text').value = '';

            // Return home after delay
            setTimeout(() => {
                goHome();
            }, 2000);
        } else {
            throw new Error('Failed to submit');
        }
    } catch (error) {
        console.error('Feedback submission error:', error);
        statusEl.textContent = '❌ Could not send. Please try again.';
        statusEl.className = 'feedback-status error';
        submitBtn.disabled = false;
    }
}
