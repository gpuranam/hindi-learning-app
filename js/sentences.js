// Hindi Learning App - Conversational Sentences
// Daily sentences for 7-8 year olds that use words from existing categories

const conversations = {
    withFamily: {
        name: "Talking with Family",
        icon: "👨‍👩‍👧",
        description: "Daily conversations at home",
        sentences: [
            {
                hindi: "माँ, मुझे भूख लगी है।",
                romanized: "Maa, mujhe bhookh lagi hai.",
                english: "Mom, I am hungry.",
                context: "When you're hungry and want to tell mom",
                linkedWords: [
                    { category: "family", word: "Maa" }
                ]
            },
            {
                hindi: "पापा, आप कहाँ हैं?",
                romanized: "Papa, aap kahaan hain?",
                english: "Dad, where are you?",
                context: "When looking for dad",
                linkedWords: [
                    { category: "family", word: "Papa" }
                ]
            },
            {
                hindi: "भाई, मेरे साथ खेलो।",
                romanized: "Bhai, mere saath khelo.",
                english: "Brother, play with me.",
                context: "Asking your brother to play",
                linkedWords: [
                    { category: "family", word: "Bhai" }
                ]
            },
            {
                hindi: "बहन, यह लाल रंग है।",
                romanized: "Behen, yeh laal rang hai.",
                english: "Sister, this is red color.",
                context: "Showing something red to your sister",
                linkedWords: [
                    { category: "family", word: "Behen" },
                    { category: "colors", word: "Laal" }
                ]
            },
            {
                hindi: "माँ, मुझे दूध दो।",
                romanized: "Maa, mujhe doodh do.",
                english: "Mom, give me milk.",
                context: "Asking mom for milk",
                linkedWords: [
                    { category: "family", word: "Maa" },
                    { category: "food", word: "Doodh" }
                ]
            },
            {
                hindi: "पापा, मुझे एक सेब चाहिए।",
                romanized: "Papa, mujhe ek seb chahiye.",
                english: "Dad, I want one apple.",
                context: "Asking dad for an apple",
                linkedWords: [
                    { category: "family", word: "Papa" },
                    { category: "numbers", word: "Ek" },
                    { category: "food", word: "Seb" }
                ]
            },
            {
                hindi: "माँ, बिल्ली कहाँ है?",
                romanized: "Maa, billi kahaan hai?",
                english: "Mom, where is the cat?",
                context: "Asking mom about the cat",
                linkedWords: [
                    { category: "family", word: "Maa" },
                    { category: "animals", word: "Billi" }
                ]
            }
        ]
    },

    withGrandparents: {
        name: "With Grandparents",
        icon: "👴👵",
        description: "Talking with dada and dadi",
        sentences: [
            {
                hindi: "दादा, नमस्ते!",
                romanized: "Dada, namaste!",
                english: "Grandfather, hello!",
                context: "Greeting your grandfather",
                linkedWords: [
                    { category: "family", word: "Dada" },
                    { category: "greetings", word: "Namaste" }
                ]
            },
            {
                hindi: "दादी, शुभ प्रभात!",
                romanized: "Dadi, shubh prabhaat!",
                english: "Grandmother, good morning!",
                context: "Saying good morning to grandmother",
                linkedWords: [
                    { category: "family", word: "Dadi" },
                    { category: "greetings", word: "Shubh Prabhaat" }
                ]
            },
            {
                hindi: "दादा, मुझे कहानी सुनाओ।",
                romanized: "Dada, mujhe kahani sunao.",
                english: "Grandfather, tell me a story.",
                context: "Asking grandfather for a story",
                linkedWords: [
                    { category: "family", word: "Dada" }
                ]
            },
            {
                hindi: "दादी, यह नीला फूल है।",
                romanized: "Dadi, yeh neela phool hai.",
                english: "Grandmother, this is a blue flower.",
                context: "Showing grandmother a flower",
                linkedWords: [
                    { category: "family", word: "Dadi" },
                    { category: "colors", word: "Neela" }
                ]
            },
            {
                hindi: "दादा, कुत्ता बहुत प्यारा है।",
                romanized: "Dada, kutta bahut pyaara hai.",
                english: "Grandfather, the dog is very cute.",
                context: "Talking about a dog with grandfather",
                linkedWords: [
                    { category: "family", word: "Dada" },
                    { category: "animals", word: "Kutta" }
                ]
            },
            {
                hindi: "दादी, शुभ रात्रि।",
                romanized: "Dadi, shubh raatri.",
                english: "Grandmother, good night.",
                context: "Saying good night to grandmother",
                linkedWords: [
                    { category: "family", word: "Dadi" },
                    { category: "greetings", word: "Shubh Raatri" }
                ]
            },
            {
                hindi: "दादा, आप कैसे हैं?",
                romanized: "Dada, aap kaise hain?",
                english: "Grandfather, how are you?",
                context: "Asking grandfather how he is",
                linkedWords: [
                    { category: "family", word: "Dada" },
                    { category: "greetings", word: "Aap kaise hain?" }
                ]
            }
        ]
    },

    daily: {
        name: "Daily Phrases",
        icon: "🌞",
        description: "Sentences you use every day",
        sentences: [
            {
                hindi: "मुझे पानी चाहिए।",
                romanized: "Mujhe paani chahiye.",
                english: "I need water.",
                context: "When you are thirsty",
                linkedWords: [
                    { category: "food", word: "Paani" }
                ]
            },
            {
                hindi: "मैं ठीक हूँ, धन्यवाद।",
                romanized: "Main theek hoon, dhanyavaad.",
                english: "I am fine, thank you.",
                context: "Replying when someone asks how you are",
                linkedWords: [
                    { category: "greetings", word: "Main theek hoon" },
                    { category: "greetings", word: "Dhanyavaad" }
                ]
            },
            {
                hindi: "मुझे रोटी और चावल खाना है।",
                romanized: "Mujhe roti aur chaaval khaana hai.",
                english: "I want to eat bread and rice.",
                context: "Telling what you want to eat",
                linkedWords: [
                    { category: "food", word: "Roti" },
                    { category: "food", word: "Chaaval" }
                ]
            },
            {
                hindi: "यह केला पीला है।",
                romanized: "Yeh kela peela hai.",
                english: "This banana is yellow.",
                context: "Describing a banana",
                linkedWords: [
                    { category: "food", word: "Kela" },
                    { category: "colors", word: "Peela" }
                ]
            },
            {
                hindi: "मुझे दो आम चाहिए।",
                romanized: "Mujhe do aam chahiye.",
                english: "I need two mangoes.",
                context: "Asking for mangoes",
                linkedWords: [
                    { category: "numbers", word: "Do" },
                    { category: "food", word: "Aam" }
                ]
            },
            {
                hindi: "शेर बहुत बड़ा है।",
                romanized: "Sher bahut bada hai.",
                english: "The lion is very big.",
                context: "Describing a lion",
                linkedWords: [
                    { category: "animals", word: "Sher" }
                ]
            },
            {
                hindi: "हाथी का रंग काला है।",
                romanized: "Haathi ka rang kaala hai.",
                english: "The elephant's color is black/grey.",
                context: "Describing an elephant's color",
                linkedWords: [
                    { category: "animals", word: "Haathi" },
                    { category: "colors", word: "Kaala" }
                ]
            }
        ]
    },

    polite: {
        name: "Polite Words",
        icon: "🙏",
        description: "Being polite and respectful",
        sentences: [
            {
                hindi: "कृपया मेरी मदद करो।",
                romanized: "Kripaya meri madad karo.",
                english: "Please help me.",
                context: "Asking for help politely",
                linkedWords: [
                    { category: "greetings", word: "Kripaya" }
                ]
            },
            {
                hindi: "धन्यवाद माँ!",
                romanized: "Dhanyavaad maa!",
                english: "Thank you mom!",
                context: "Thanking your mother",
                linkedWords: [
                    { category: "greetings", word: "Dhanyavaad" },
                    { category: "family", word: "Maa" }
                ]
            },
            {
                hindi: "अलविदा दादी, फिर मिलेंगे।",
                romanized: "Alvida dadi, phir milenge.",
                english: "Goodbye grandmother, see you again.",
                context: "Saying goodbye to grandmother",
                linkedWords: [
                    { category: "greetings", word: "Alvida" },
                    { category: "family", word: "Dadi" }
                ]
            },
            {
                hindi: "कृपया मुझे तीन अंडे दो।",
                romanized: "Kripaya mujhe teen ande do.",
                english: "Please give me three eggs.",
                context: "Politely asking for eggs",
                linkedWords: [
                    { category: "greetings", word: "Kripaya" },
                    { category: "numbers", word: "Teen" },
                    { category: "food", word: "Anda" }
                ]
            },
            {
                hindi: "नमस्ते चाचा, आप कैसे हैं?",
                romanized: "Namaste chacha, aap kaise hain?",
                english: "Hello uncle, how are you?",
                context: "Greeting your uncle",
                linkedWords: [
                    { category: "greetings", word: "Namaste" },
                    { category: "family", word: "Chacha" },
                    { category: "greetings", word: "Aap kaise hain?" }
                ]
            },
            {
                hindi: "धन्यवाद पापा, आप बहुत अच्छे हैं।",
                romanized: "Dhanyavaad papa, aap bahut achhe hain.",
                english: "Thank you dad, you are very nice.",
                context: "Thanking your father",
                linkedWords: [
                    { category: "greetings", word: "Dhanyavaad" },
                    { category: "family", word: "Papa" }
                ]
            },
            {
                hindi: "शुभ प्रभात चाची!",
                romanized: "Shubh prabhaat chachi!",
                english: "Good morning aunty!",
                context: "Greeting your aunt in the morning",
                linkedWords: [
                    { category: "greetings", word: "Shubh Prabhaat" },
                    { category: "family", word: "Chachi" }
                ]
            }
        ]
    },

    counting: {
        name: "Counting Things",
        icon: "🔢",
        description: "Using numbers in sentences",
        sentences: [
            {
                hindi: "मेरे पास पाँच केले हैं।",
                romanized: "Mere paas paanch kele hain.",
                english: "I have five bananas.",
                context: "Counting your bananas",
                linkedWords: [
                    { category: "numbers", word: "Paanch" },
                    { category: "food", word: "Kela" }
                ]
            },
            {
                hindi: "मैंने चार सेब खाए।",
                romanized: "Maine chaar seb khaye.",
                english: "I ate four apples.",
                context: "Telling how many apples you ate",
                linkedWords: [
                    { category: "numbers", word: "Chaar" },
                    { category: "food", word: "Seb" }
                ]
            },
            {
                hindi: "बगीचे में सात चिड़िया हैं।",
                romanized: "Bageeche mein saat chidiya hain.",
                english: "There are seven birds in the garden.",
                context: "Counting birds",
                linkedWords: [
                    { category: "numbers", word: "Saat" },
                    { category: "animals", word: "Chidiya" }
                ]
            },
            {
                hindi: "मुझे छह रोटी चाहिए।",
                romanized: "Mujhe chhah roti chahiye.",
                english: "I need six breads.",
                context: "Asking for rotis",
                linkedWords: [
                    { category: "numbers", word: "Chhah" },
                    { category: "food", word: "Roti" }
                ]
            },
            {
                hindi: "यहाँ दस गाय हैं।",
                romanized: "Yahaan das gaay hain.",
                english: "There are ten cows here.",
                context: "Counting cows",
                linkedWords: [
                    { category: "numbers", word: "Das" },
                    { category: "animals", word: "Gaay" }
                ]
            },
            {
                hindi: "मेरे पास तीन हरे सेब हैं।",
                romanized: "Mere paas teen hare seb hain.",
                english: "I have three green apples.",
                context: "Describing what you have",
                linkedWords: [
                    { category: "numbers", word: "Teen" },
                    { category: "colors", word: "Hara" },
                    { category: "food", word: "Seb" }
                ]
            }
        ]
    },

    animals: {
        name: "About Animals",
        icon: "🦁",
        description: "Talking about animals",
        sentences: [
            {
                hindi: "कुत्ता भौंक रहा है।",
                romanized: "Kutta bhaunk raha hai.",
                english: "The dog is barking.",
                context: "When you hear a dog bark",
                linkedWords: [
                    { category: "animals", word: "Kutta" }
                ]
            },
            {
                hindi: "बिल्ली दूध पी रही है।",
                romanized: "Billi doodh pee rahi hai.",
                english: "The cat is drinking milk.",
                context: "Describing what the cat is doing",
                linkedWords: [
                    { category: "animals", word: "Billi" },
                    { category: "food", word: "Doodh" }
                ]
            },
            {
                hindi: "घोड़ा बहुत तेज़ दौड़ता है।",
                romanized: "Ghoda bahut tez daudta hai.",
                english: "The horse runs very fast.",
                context: "Talking about a horse",
                linkedWords: [
                    { category: "animals", word: "Ghoda" }
                ]
            },
            {
                hindi: "बंदर केला खा रहा है।",
                romanized: "Bandar kela kha raha hai.",
                english: "The monkey is eating a banana.",
                context: "Describing what a monkey is doing",
                linkedWords: [
                    { category: "animals", word: "Bandar" },
                    { category: "food", word: "Kela" }
                ]
            },
            {
                hindi: "गाय का रंग सफ़ेद है।",
                romanized: "Gaay ka rang safed hai.",
                english: "The cow's color is white.",
                context: "Describing a cow",
                linkedWords: [
                    { category: "animals", word: "Gaay" },
                    { category: "colors", word: "Safed" }
                ]
            },
            {
                hindi: "चिड़िया पेड़ पर बैठी है।",
                romanized: "Chidiya ped par baithi hai.",
                english: "The bird is sitting on the tree.",
                context: "Describing where the bird is",
                linkedWords: [
                    { category: "animals", word: "Chidiya" }
                ]
            }
        ]
    }
};

// ===========================================
// Helper Functions
// ===========================================

/**
 * Get all sentences from all conversation categories
 */
function getAllSentences() {
    let allSentences = [];
    for (const category in conversations) {
        allSentences = allSentences.concat(
            conversations[category].sentences.map(s => ({
                ...s,
                category: category,
                categoryName: conversations[category].name
            }))
        );
    }
    return allSentences;
}

/**
 * Get random sentences for games/quizzes
 */
function getRandomSentences(count, category = null) {
    let sentences;
    if (category && conversations[category]) {
        sentences = [...conversations[category].sentences];
    } else {
        sentences = getAllSentences();
    }

    const shuffled = sentences.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get sentences that use a specific word from a category
 * This helps link words to sentences for reinforcement
 */
function getSentencesByLinkedWord(wordCategory, wordRomanized) {
    const allSentences = getAllSentences();
    return allSentences.filter(sentence =>
        sentence.linkedWords.some(
            link => link.category === wordCategory &&
                    link.word.toLowerCase() === wordRomanized.toLowerCase()
        )
    );
}

/**
 * Get the word details from lessons for a linked word
 */
function getLinkedWordDetails(category, romanized) {
    if (!lessons[category]) return null;
    return lessons[category].phrases.find(
        p => p.romanized.toLowerCase() === romanized.toLowerCase()
    );
}

/**
 * Get all unique linked words from sentences in a category
 */
function getLinkedWordsForCategory(conversationCategory) {
    if (!conversations[conversationCategory]) return [];

    const linkedWords = new Set();
    conversations[conversationCategory].sentences.forEach(sentence => {
        sentence.linkedWords.forEach(link => {
            linkedWords.add(`${link.category}:${link.word}`);
        });
    });

    return Array.from(linkedWords).map(key => {
        const [category, word] = key.split(':');
        return { category, word, details: getLinkedWordDetails(category, word) };
    });
}
