// Hindi Learning App - Lesson Data

const lessons = {
    greetings: {
        name: "Greetings",
        icon: "👋",
        phrases: [
            { hindi: "नमस्ते", romanized: "Namaste", english: "Hello", emoji: "👋" },
            { hindi: "शुभ प्रभात", romanized: "Shubh Prabhaat", english: "Good morning", emoji: "🌅" },
            { hindi: "शुभ रात्रि", romanized: "Shubh Raatri", english: "Good night", emoji: "🌙" },
            { hindi: "आप कैसे हैं?", romanized: "Aap kaise hain?", english: "How are you?", emoji: "😊" },
            { hindi: "मैं ठीक हूँ", romanized: "Main theek hoon", english: "I am fine", emoji: "👍" },
            { hindi: "धन्यवाद", romanized: "Dhanyavaad", english: "Thank you", emoji: "🙏" },
            { hindi: "अलविदा", romanized: "Alvida", english: "Goodbye", emoji: "👋" },
            { hindi: "कृपया", romanized: "Kripaya", english: "Please", emoji: "🙏" }
        ]
    },
    family: {
        name: "Family",
        icon: "👨‍👩‍👧",
        phrases: [
            { hindi: "माँ", romanized: "Maa", english: "Mom", emoji: "👩" },
            { hindi: "पापा", romanized: "Papa", english: "Dad", emoji: "👨" },
            { hindi: "भाई", romanized: "Bhai", english: "Brother", emoji: "👦" },
            { hindi: "बहन", romanized: "Behen", english: "Sister", emoji: "👧" },
            { hindi: "दादा", romanized: "Dada", english: "Grandfather", emoji: "👴" },
            { hindi: "दादी", romanized: "Dadi", english: "Grandmother", emoji: "👵" },
            { hindi: "चाचा", romanized: "Chacha", english: "Uncle", emoji: "👨" },
            { hindi: "चाची", romanized: "Chachi", english: "Aunt", emoji: "👩" }
        ]
    },
    numbers: {
        name: "Numbers",
        icon: "🔢",
        phrases: [
            { hindi: "एक", romanized: "Ek", english: "One (1)", emoji: "1️⃣" },
            { hindi: "दो", romanized: "Do", english: "Two (2)", emoji: "2️⃣" },
            { hindi: "तीन", romanized: "Teen", english: "Three (3)", emoji: "3️⃣" },
            { hindi: "चार", romanized: "Chaar", english: "Four (4)", emoji: "4️⃣" },
            { hindi: "पाँच", romanized: "Paanch", english: "Five (5)", emoji: "5️⃣" },
            { hindi: "छह", romanized: "Chhah", english: "Six (6)", emoji: "6️⃣" },
            { hindi: "सात", romanized: "Saat", english: "Seven (7)", emoji: "7️⃣" },
            { hindi: "आठ", romanized: "Aath", english: "Eight (8)", emoji: "8️⃣" },
            { hindi: "नौ", romanized: "Nau", english: "Nine (9)", emoji: "9️⃣" },
            { hindi: "दस", romanized: "Das", english: "Ten (10)", emoji: "🔟" }
        ]
    },
    colors: {
        name: "Colors",
        icon: "🎨",
        phrases: [
            { hindi: "लाल", romanized: "Laal", english: "Red", emoji: "🔴" },
            { hindi: "नीला", romanized: "Neela", english: "Blue", emoji: "🔵" },
            { hindi: "हरा", romanized: "Hara", english: "Green", emoji: "🟢" },
            { hindi: "पीला", romanized: "Peela", english: "Yellow", emoji: "🟡" },
            { hindi: "नारंगी", romanized: "Naarangi", english: "Orange", emoji: "🟠" },
            { hindi: "गुलाबी", romanized: "Gulaabi", english: "Pink", emoji: "🩷" },
            { hindi: "बैंगनी", romanized: "Baingani", english: "Purple", emoji: "🟣" },
            { hindi: "सफ़ेद", romanized: "Safed", english: "White", emoji: "⚪" },
            { hindi: "काला", romanized: "Kaala", english: "Black", emoji: "⚫" }
        ]
    },
    food: {
        name: "Food",
        icon: "🍎",
        phrases: [
            { hindi: "सेब", romanized: "Seb", english: "Apple", emoji: "🍎" },
            { hindi: "केला", romanized: "Kela", english: "Banana", emoji: "🍌" },
            { hindi: "आम", romanized: "Aam", english: "Mango", emoji: "🥭" },
            { hindi: "रोटी", romanized: "Roti", english: "Bread", emoji: "🫓" },
            { hindi: "चावल", romanized: "Chaaval", english: "Rice", emoji: "🍚" },
            { hindi: "दूध", romanized: "Doodh", english: "Milk", emoji: "🥛" },
            { hindi: "पानी", romanized: "Paani", english: "Water", emoji: "💧" },
            { hindi: "अंडा", romanized: "Anda", english: "Egg", emoji: "🥚" }
        ]
    },
    animals: {
        name: "Animals",
        icon: "🐕",
        phrases: [
            { hindi: "कुत्ता", romanized: "Kutta", english: "Dog", emoji: "🐕" },
            { hindi: "बिल्ली", romanized: "Billi", english: "Cat", emoji: "🐱" },
            { hindi: "गाय", romanized: "Gaay", english: "Cow", emoji: "🐄" },
            { hindi: "घोड़ा", romanized: "Ghoda", english: "Horse", emoji: "🐴" },
            { hindi: "हाथी", romanized: "Haathi", english: "Elephant", emoji: "🐘" },
            { hindi: "शेर", romanized: "Sher", english: "Lion", emoji: "🦁" },
            { hindi: "बंदर", romanized: "Bandar", english: "Monkey", emoji: "🐵" },
            { hindi: "चिड़िया", romanized: "Chidiya", english: "Bird", emoji: "🐦" }
        ]
    }
};

// Get all phrases from all categories (for games)
function getAllPhrases() {
    let allPhrases = [];
    for (const category in lessons) {
        allPhrases = allPhrases.concat(lessons[category].phrases);
    }
    return allPhrases;
}

// Get random phrases for games
function getRandomPhrases(count, category = null) {
    let phrases;
    if (category && lessons[category]) {
        phrases = [...lessons[category].phrases];
    } else {
        phrases = getAllPhrases();
    }

    // Shuffle and return requested count
    const shuffled = phrases.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

// Shuffle array helper
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
