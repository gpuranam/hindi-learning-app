// Hindi Learning App - Progress Tracking

const STORAGE_KEY = 'hindiLearningProgress';

// Badge definitions
const badges = [
    { id: 'first_lesson', name: 'First Steps', icon: '🎯', description: 'Complete your first lesson', condition: (p) => p.lessonsCompleted >= 1 },
    { id: 'five_lessons', name: 'Quick Learner', icon: '📚', description: 'Complete 5 lessons', condition: (p) => p.lessonsCompleted >= 5 },
    { id: 'all_categories', name: 'Explorer', icon: '🗺️', description: 'Try all categories', condition: (p) => Object.keys(p.categoryProgress).length >= 6 },
    { id: 'ten_stars', name: 'Star Collector', icon: '⭐', description: 'Earn 10 stars', condition: (p) => p.totalStars >= 10 },
    { id: 'twenty_stars', name: 'Superstar', icon: '🌟', description: 'Earn 20 stars', condition: (p) => p.totalStars >= 20 },
    { id: 'first_game', name: 'Gamer', icon: '🎮', description: 'Play your first game', condition: (p) => p.gamesPlayed >= 1 },
    { id: 'five_games', name: 'Game Master', icon: '🏆', description: 'Play 5 games', condition: (p) => p.gamesPlayed >= 5 },
    { id: 'perfect_match', name: 'Perfect Match', icon: '💯', description: 'Get 100% in match game', condition: (p) => p.perfectGames >= 1 },
    { id: 'master', name: 'Hindi Master', icon: '👑', description: 'Complete all lessons', condition: (p) => p.lessonsCompleted >= 6 }
];

// Default progress structure
function getDefaultProgress() {
    return {
        totalStars: 0,
        lessonsCompleted: 0,
        gamesPlayed: 0,
        perfectGames: 0,
        categoryProgress: {},
        earnedBadges: [],
        lastPlayed: null
    };
}

// Load progress from localStorage
function loadProgress() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return { ...getDefaultProgress(), ...JSON.parse(saved) };
        }
    } catch (e) {
        console.error('Error loading progress:', e);
    }
    return getDefaultProgress();
}

// Save progress to localStorage
function saveProgress(progress) {
    try {
        progress.lastPlayed = new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
        console.error('Error saving progress:', e);
    }
}

// Get current progress
let currentProgress = loadProgress();

// Add stars and check for new badges
function addStars(amount) {
    currentProgress.totalStars += amount;
    saveProgress(currentProgress);
    updateStarsDisplay();
    checkBadges();
}

// Mark a lesson as completed for a category
function completeLesson(category) {
    if (!currentProgress.categoryProgress[category]) {
        currentProgress.categoryProgress[category] = {
            completed: false,
            stars: 0,
            timesCompleted: 0
        };
    }

    const catProgress = currentProgress.categoryProgress[category];

    if (!catProgress.completed) {
        catProgress.completed = true;
        currentProgress.lessonsCompleted++;
    }

    catProgress.timesCompleted++;
    catProgress.stars++;
    currentProgress.totalStars++;

    saveProgress(currentProgress);
    updateStarsDisplay();

    return checkBadges();
}

// Record a game played
function recordGamePlayed(perfect = false) {
    currentProgress.gamesPlayed++;
    if (perfect) {
        currentProgress.perfectGames++;
    }
    saveProgress(currentProgress);
    return checkBadges();
}

// Check for newly earned badges
function checkBadges() {
    const newBadges = [];

    for (const badge of badges) {
        if (!currentProgress.earnedBadges.includes(badge.id)) {
            if (badge.condition(currentProgress)) {
                currentProgress.earnedBadges.push(badge.id);
                newBadges.push(badge);
            }
        }
    }

    if (newBadges.length > 0) {
        saveProgress(currentProgress);
    }

    return newBadges;
}

// Get progress percentage
function getProgressPercentage() {
    const totalCategories = Object.keys(lessons).length;
    const completedCategories = Object.values(currentProgress.categoryProgress)
        .filter(cat => cat.completed).length;
    return Math.round((completedCategories / totalCategories) * 100);
}

// Update the stars display in header
function updateStarsDisplay() {
    const starsElement = document.getElementById('total-stars');
    if (starsElement) {
        starsElement.textContent = currentProgress.totalStars;
    }
}

// Reset all progress
function resetProgress() {
    currentProgress = getDefaultProgress();
    saveProgress(currentProgress);
    updateStarsDisplay();
}

// Get category progress for display
function getCategoryProgress(category) {
    return currentProgress.categoryProgress[category] || { completed: false, stars: 0, timesCompleted: 0 };
}

// Check if badge is earned
function isBadgeEarned(badgeId) {
    return currentProgress.earnedBadges.includes(badgeId);
}
