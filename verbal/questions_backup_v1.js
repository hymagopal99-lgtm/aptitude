const questionsDataV1 = {
    easy: [
        {
            id: 1,
            type: "synonym",
            question: "Choose the synonym for the word: **HAPPY**",
            options: ["Sad", "Joyful", "Angry", "Tired"],
            answer: 1,
            explanation: "'Joyful' means feeling or expressing great happiness."
        },
        {
            id: 2,
            type: "fill_blank",
            question: "The cat sat ___ the mat.",
            options: ["in", "on", "at", "to"],
            answer: 1,
            explanation: "We use 'on' to show position on a surface."
        },
        {
            id: 3,
            type: "antonym",
            question: "Select the opposite of: **COLD**",
            options: ["Freezing", "Hot", "Cool", "Winter"],
            answer: 1,
            explanation: "The opposite of cold is hot."
        },
        {
            id: 4,
            type: "sentence_correction",
            question: "Identify the correct sentence:",
            options: ["She go to school everyday.", "She going to school everyday.", "She goes to school everyday.", "She gone to school everyday."],
            answer: 2,
            explanation: "For third-person singular (Site), we add 'es' to the verb 'go' in present simple tense."
        },
        {
            id: 5,
            type: "vocabulary",
            question: "Which word is a fruit?",
            options: ["Carrot", "Apple", "Potato", "Onion"],
            answer: 1,
            explanation: "Apple is a fruit, while the others are vegetables."
        },
        {
            id: 6,
            type: "synonym",
            question: "Choose a synonym for: **QUICK**",
            options: ["Slow", "Fast", "Heavy", "Light"],
            answer: 1,
            explanation: "Quick and Fast both mean moving with speed."
        },
        {
            id: 7,
            type: "antonym",
            question: "Choose an antonym for: **BIG**",
            options: ["Large", "Huge", "Small", "Giant"],
            answer: 2,
            explanation: "Small is the opposite of Big."
        },
        {
            id: 8,
            type: "fill_blank",
            question: "She ___ an apple every day.",
            options: ["eat", "eats", "eating", "ate"],
            answer: 1,
            explanation: "Third person singular 'She' takes 'eats' in the present tense."
        },
        {
            id: 9,
            type: "spelling",
            question: "Which word is spelled correctly?",
            options: ["Recieve", "Receive", "Receeve", "Riceive"],
            answer: 1,
            explanation: "'Receive' follows the 'i before e except after c' rule."
        },
        {
            id: 10,
            type: "analogy",
            question: "Bird is to Fly as Fish is to ___",
            options: ["Walk", "Run", "Swim", "Sky"],
            answer: 2,
            explanation: "Birds fly in the air; fish swim in the water."
        },
        {
            id: 11,
            type: "synonym",
            question: "Choose the synonym for: **BEGIN**",
            options: ["Start", "Finish", "End", "Stop"],
            answer: 0,
            explanation: "Begin means to start something."
        },
        {
            id: 12,
            type: "antonym",
            question: "Choose the antonym for: **DAY**",
            options: ["Light", "Morning", "Night", "Sun"],
            answer: 2,
            explanation: "Night is the opposite time period of Day."
        },
        {
            id: 13,
            type: "fill_blank",
            question: "I have ___ umbrella.",
            options: ["a", "an", "the", "two"],
            answer: 1,
            explanation: "'An' is used before words starting with a vowel sound like 'umbrella'."
        },
        {
            id: 14,
            type: "vocabulary",
            question: "A place where books are kept is called a ___",
            options: ["Park", "Library", "Kitchen", "Gym"],
            answer: 1,
            explanation: "A library is a place where books are kept."
        },
        {
            id: 15,
            type: "sentence_ordering",
            question: "Rearrange: is / name / My / John.",
            options: ["My name is John.", "Name my is John.", "Is my name John.", "John is my name."],
            answer: 0,
            explanation: "The standard subject-verb-object order is 'My name is John'."
        },
        {
            id: 16,
            type: "synonym",
            question: "Choose the synonym for: **RICH**",
            options: ["Poor", "Wealthy", "Weak", "Sad"],
            answer: 1,
            explanation: "Wealthy means having a lot of money, same as Rich."
        },
        {
            id: 17,
            type: "antonym",
            question: "Choose the antonym for: **HARD**",
            options: ["Soft", "Difficult", "Tough", "Solid"],
            answer: 0,
            explanation: "Soft is the opposite of Hard (texture)."
        },
        {
            id: 18,
            type: "fill_blank",
            question: "We ___ to the park yesterday.",
            options: ["go", "gone", "went", "going"],
            answer: 2,
            explanation: "Past tense of 'go' is 'went'."
        },
        {
            id: 19,
            type: "grammar",
            question: "___ you like ice cream?",
            options: ["Does", "Do", "Is", "Are"],
            answer: 1,
            explanation: "Use 'Do' with 'you' for questions."
        },
        {
            id: 20,
            type: "vocabulary",
            question: "The baby of a dog is called a ___",
            options: ["Kitten", "Puppy", "Cub", "Calf"],
            answer: 1,
            explanation: "A puppy is a young dog."
        },
        {
            id: 21,
            type: "synonym",
            question: "Choose the synonym for: **CLEAN**",
            options: ["Dirty", "Tidy", "Messy", "Old"],
            answer: 1,
            explanation: "Tidy means neat and clean."
        },
        {
            id: 22,
            type: "antonym",
            question: "Choose the antonym for: **ALWAYS**",
            options: ["Forever", "Never", "Sometimes", "Often"],
            answer: 1,
            explanation: "Never is the direct opposite of Always."
        },
        {
            id: 23,
            type: "fill_blank",
            question: "The sun ___ in the East.",
            options: ["rise", "rising", "rises", "rose"],
            answer: 2,
            explanation: "Universal truths use present simple tense: 'rises'."
        },
        {
            id: 24,
            type: "one_word",
            question: "A person who teaches is a ___",
            options: ["Doctor", "Teacher", "Driver", "Farmer"],
            answer: 1,
            explanation: "A teacher is someone who teaches."
        },
        {
            id: 25,
            type: "spelling",
            question: "Which is correct?",
            options: ["Teacher", "Teecher", "Techer", "Tacher"],
            answer: 0,
            explanation: "Teacher is the correct spelling."
        }
    ],
    intermediate: [
        {
            id: 1,
            type: "synonym",
            question: "Choose the synonym for: **AMBITIOUS**",
            options: ["Lazy", "Determined", "Simple", "Weak"],
            answer: 1,
            explanation: "'Ambitious' means having or showing a strong desire and determination to succeed."
        },
        {
            id: 2,
            type: "fill_blank",
            question: "Despite the heavy rain, the match was not ___.",
            options: ["cancelled", "started", "played", "enjoyed"],
            answer: 0,
            explanation: "The word 'Despite' suggests a contrast. Even though it rained, the match not being 'cancelled' fits the context."
        },
        {
            id: 3,
            type: "error_spotting",
            question: "Find the error: 'He has been working here since three years.'",
            options: ["He has", "been working", "here", "since three years"],
            answer: 3,
            explanation: "We use 'for' with a duration of time (three years), not 'since'. Correct: 'for three years'."
        },
        {
            id: 4,
            type: "reading_comp",
            question: "Passage: 'The economy is showing signs of recovery. Unemployment rates have dropped for the third consecutive month.' \nWhat does the passage imply?",
            options: ["The economy is getting worse.", "More people are finding jobs.", "Unemployment is rising.", "The economy is stable."],
            answer: 1,
            explanation: "If unemployment rates drop, it means fewer people are unemployed, so more people are finding jobs."
        },
        {
            id: 5,
            type: "antonym",
            question: "Choose the antonym for: **TRANSPARENT**",
            options: ["Clear", "Opaque", "Glassy", "See-through"],
            answer: 1,
            explanation: "'Opaque' means not able to be seen through, which is the opposite of transparent."
        },
        {
            id: 6,
            type: "vocabulary",
            question: "What does 'Beneficial' mean?",
            options: ["Harmful", "Useless", "Helpful", "Dangerous"],
            answer: 2,
            explanation: "Beneficial means resulting in good; favorable or helpful."
        },
        {
            id: 7,
            type: "idiom",
            question: "What does the idiom 'Break a leg' mean?",
            options: ["Get hurt", "Good luck", "Stop working", "Dance well"],
            answer: 1,
            explanation: "'Break a leg' is a theatrical idiom used to wish someone good luck."
        },
        {
            id: 8,
            type: "fill_blank",
            question: "The manager ___ the proposal immediately.",
            options: ["accepted", "excepted", "expected", "access"],
            answer: 0,
            explanation: "To 'accept' means to agree to receive or undertake something."
        },
        {
            id: 9,
            type: "synonym",
            question: "Synonym for **CANDID**:",
            options: ["Secretive", "Frank", "Dishonest", "Shy"],
            answer: 1,
            explanation: "Candid means truthful and straightforward; frank."
        },
        {
            id: 10,
            type: "antonym",
            question: "Antonym for **OPTIMISTIC**:",
            options: ["Hopeful", "Pessimistic", "Positive", "Bright"],
            answer: 1,
            explanation: "Pessimistic means tending to see the worst aspect of things, opposite of Optimistic."
        },
        {
            id: 11,
            type: "grammar",
            question: "Which sentence is correct?",
            options: ["Its a nice day.", "It's a nice day.", "Its' a nice day.", "It a nice day."],
            answer: 1,
            explanation: "'It's' is the contraction for 'It is'."
        },
        {
            id: 12,
            type: "one_word",
            question: "A person who writes code is a ___",
            options: ["Doctor", "Author", "Programmer", "Artist"],
            answer: 2,
            explanation: "A programmer writes computer code configuration."
        },
        {
            id: 13,
            type: "fill_blank",
            question: "She is good ___ playing the piano.",
            options: ["in", "at", "on", "for"],
            answer: 1,
            explanation: "The correct preposition for ability is 'good at'."
        },
        {
            id: 14,
            type: "vocabulary",
            question: "Choose the odd one out:",
            options: ["Table", "Chair", "Sofa", "Spoon"],
            answer: 3,
            explanation: "Spoon is cutlery; the others are furniture."
        },
        {
            id: 15,
            type: "jumbled_sentence",
            question: "Order the words: interesting / was / movie / the / very",
            options: ["The movie was very interesting.", "Interesting was the movie very.", "Very the movie was interesting.", "Was the movie very interesting."],
            answer: 0,
            explanation: "Subject (The movie) + Verb (was) + Adverb (very) + Adjective (interesting)."
        },
        {
            id: 16,
            type: "synonym",
            question: "Synonym for **HUGE**:",
            options: ["Tiny", "Gigantic", "Small", "Miniature"],
            answer: 1,
            explanation: "Gigantic means of very great size or extent, similar to Huge."
        },
        {
            id: 17,
            type: "antonym",
            question: "Antonym for **ANCIENT**:",
            options: ["Old", "Modern", "Antique", "Past"],
            answer: 1,
            explanation: "Modern relates to the present times, opposite of Ancient."
        },
        {
            id: 18,
            type: "idiom",
            question: "Meaning of 'Piece of cake':",
            options: ["Tasty food", "Something very easy", "A part of something", "Difficult task"],
            answer: 1,
            explanation: "Something described as a 'piece of cake' is very easy to do."
        },
        {
            id: 19,
            type: "fill_blank",
            question: "Neither the teacher nor the students ___ present.",
            options: ["is", "are", "was", "has"],
            answer: 1,
            explanation: "With 'neither...nor', the verb agrees with the noun closest to it (students -> are)."
        },
        {
            id: 20,
            type: "spelling",
            question: "Select correct spelling:",
            options: ["Accomodate", "Accommodate", "Acommodate", "Accomoddate"],
            answer: 1,
            explanation: "'Accommodate' has two c's and two m's."
        },
        {
            id: 21,
            type: "synonym",
            question: "Synonym for **WEALTHY**:",
            options: ["Poor", "Affluent", "Destitute", "Needy"],
            answer: 1,
            explanation: "Affluent means having a great deal of money; wealthy."
        },
        {
            id: 22,
            type: "antonym",
            question: "Antonym for **BRAVE**:",
            options: ["Courageous", "Cowardly", "Bold", "Fearless"],
            answer: 1,
            explanation: "Cowardly means lacking courage, opposite of Brave."
        },
        {
            id: 23,
            type: "grammar",
            question: "If I ___ you, I would accept the offer.",
            options: ["was", "were", "am", "be"],
            answer: 1,
            explanation: "In hypothetical statements (subjunctive mood), we use 'were' instead of 'was'."
        },
        {
            id: 24,
            type: "vocabulary",
            question: "A book of maps is called an ___",
            options: ["Album", "Atlas", "Almanac", "Dictionary"],
            answer: 1,
            explanation: "An atlas is a collection of maps."
        },
        {
            id: 25,
            type: "reading_comp",
            question: "Reading: 'Bees are vital for pollination. Without them, many crops would fail.' \nConclusion:",
            options: ["Bees are pests.", "Crops don't need bees.", "Bees are important for agriculture.", "Bees make honey only."],
            answer: 2,
            explanation: "The text states bees are 'vital' (important) for crops (agriculture)."
        }
    ],
    tough: [
        {
            id: 1,
            type: "vocabulary",
            question: "Choose the word describing: 'A person who is indifferent to pain or pleasure.'",
            options: ["Stoic", "Epicurean", "Cynic", "Skeptic"],
            answer: 0,
            explanation: "A 'Stoic' is a person who can endure pain or hardship without showing their feelings or complaining."
        },
        {
            id: 2,
            type: "inference",
            question: "Passage: 'The proliferation of digital media has democratized information but has simultaneously eroded the gatekeeping function of traditional journalism, leading to an epistemic crisis.' \nThe author implies that:",
            options: ["Digital media is purely beneficial.", "Traditional journalism was perfect.", "Access to information has improved, but reliability has suffered.", "Journalists should control all information."],
            answer: 2,
            explanation: "The text balances the benefit ('democratized') with the downside ('eroded gatekeeping', 'epistemic crisis'), suggesting a tradeoff between access and reliability."
        },
        {
            id: 3,
            type: "sentence_completion",
            question: "His ______ nature made him the life of the party, as he was always ready with a joke or a story.",
            options: ["morose", "gregarious", "reticent", "taciturn"],
            answer: 1,
            explanation: "'Gregarious' means fond of company; sociable. This fits someone who is the 'life of the party'."
        },
        {
            id: 4,
            type: "analogy",
            question: "EPHEMERAL : LASTING ::",
            options: ["Eternal : Permanent", "Fragile : Breakable", "Simple : Complex", "Loud : Noisy"],
            answer: 2,
            explanation: "'Ephemeral' is the opposite of 'Lasting'. Similarly, 'Simple' is the opposite of 'Complex'."
        },
        {
            id: 5,
            type: "grammar",
            question: "Identify the correct sentence structure:",
            options: ["Had I known you were coming, I would have baked a cake.", "Had I known you were coming, I would bake a cake.", "If I know you were coming, I would have baked a cake.", "If I knew you were coming, I will bake a cake."],
            answer: 0,
            explanation: "This is a Type 3 Conditional (Past Perfect + Would Have + Past Participle) used for impossible past conditions."
        },
        {
            id: 6,
            type: "vocabulary",
            question: "Meaning of **OBFUSCATE**:",
            options: ["To clarify", "To confuse", "To illuminate", "To explain"],
            answer: 1,
            explanation: "Obfuscate means to render obscure, unclear, or unintelligible."
        },
        {
            id: 7,
            type: "synonym",
            question: "Synonym for **LACONIC**:",
            options: ["Talkative", "Concise", "Verbose", "Rude"],
            answer: 1,
            explanation: "Laconic means using very few words; concise."
        },
        {
            id: 8,
            type: "antonym",
            question: "Antonym for **EPHEMERAL**:",
            options: ["Fleeting", "Permanent", "Short-lived", "Temporary"],
            answer: 1,
            explanation: "Ephemeral means lasting for a very short time; Permanent is the opposite."
        },
        {
            id: 9,
            type: "analogy",
            question: "PENURY : WEALTH ::",
            options: ["Sickness : Health", "Wisdom : Smart", "Joy : Happiness", "Brave : Bold"],
            answer: 0,
            explanation: "Penury is extreme poverty, the opposite of Wealth. Similarly, Sickness is the opposite of Health."
        },
        {
            id: 10,
            type: "sentence_completion",
            question: "The scientist’s theory was _______ by the new evidence, forcing him to reconsider his position.",
            options: ["corroborated", "debunked", "supported", "verified"],
            answer: 1,
            explanation: "If he had to 'reconsider', the evidence must have contradicted or 'debunked' his theory."
        },
        {
            id: 11,
            type: "vocabulary",
            question: "Meaning of **PERNICIOUS**:",
            options: ["Harmless", "Beneficial", "Harmful", "Kind"],
            answer: 2,
            explanation: "Pernicious means having a harmful effect, especially in a gradual or subtle way."
        },
        {
            id: 12,
            type: "logic",
            question: "Statement: All roses are flowers. Some flowers are red. \nConclusion:",
            options: ["All roses are red.", "Some roses are red.", "All flowers are roses.", "None of the above follows."],
            answer: 3,
            explanation: "Just because some flowers are red doesn't mean roses specifically are red based only on these statements."
        },
        {
            id: 13,
            type: "synonym",
            question: "Synonym for **QUINTESSENTIAL**:",
            options: ["Typical", "Average", "Mediocre", "Poor"],
            answer: 0,
            explanation: "Quintessential means representing the most perfect or typical example of a quality or class."
        },
        {
            id: 14,
            type: "antonym",
            question: "Antonym for **ALTRUISTIC**:",
            options: ["Selfish", "Generous", "Kind", "Charitable"],
            answer: 0,
            explanation: "Altruistic means showing disinterest and selfless concern for others; Selfish is the opposite."
        },
        {
            id: 15,
            type: "idiom",
            question: "Meaning of 'Devil's Advocate':",
            options: ["An evil person", "A lawyer", "Arguing the opposite view to test validity", "Someone who lies"],
            answer: 2,
            explanation: "Playing devil's advocate means expressing a contending opinion in order to provoke debate or test the strength of the opposing arguments."
        },
        {
            id: 16,
            type: "grammar",
            question: "Which consists of a Split Infinitive?",
            options: ["To boldly go", "To go boldly", "Boldly to go", "Go boldly to"],
            answer: 0,
            explanation: "'To boldly go' places an adverb (boldly) between 'to' and the verb 'go'."
        },
        {
            id: 17,
            type: "vocabulary",
            question: "What is a **NON SEQUITUR**?",
            options: ["A logical conclusion", "A statement that does not follow logically", "A type of sequence", "A math problem"],
            answer: 1,
            explanation: "Non sequitur implies a conclusion or statement that does not logically follow from the previous argument or statement."
        },
        {
            id: 18,
            type: "synonym",
            question: "Synonym for **UBIQUITOUS**:",
            options: ["Rare", "Omnipresent", "Scarce", "Hidden"],
            answer: 1,
            explanation: "Ubiquitous means present, appearing, or found everywhere."
        },
        {
            id: 19,
            type: "antonym",
            question: "Antonym for **MITIGATE**:",
            options: ["Aggravate", "Alleviate", "Reduce", "Lessen"],
            answer: 0,
            explanation: "Mitigate means to make less severe; Aggravate means to make worse or more severe."
        },
        {
            id: 20,
            type: "sentence_completion",
            question: "Her ________ behavior at the funeral shocked everyone;",
            options: ["solemn", "respectful", "flippant", "dignified"],
            answer: 2,
            explanation: "Flippant means not showing a serious or respectful attitude, which would be shocking at a funeral."
        },
        {
            id: 21,
            type: "analogy",
            question: "CANDLE : WAX ::",
            options: ["Tree : Leaf", "Paper : Pulp", "Fire : Heat", "Book : Read"],
            answer: 1,
            explanation: "A candle is made of wax; paper is made of pulp."
        },
        {
            id: 22,
            type: "vocabulary",
            question: "Meaning of **ESOTERIC**:",
            options: ["Common knowledge", "Intended for a small few with specialized knowledge", "Simple", "Public"],
            answer: 1,
            explanation: "Esoteric means intended for or likely to be understood by only a small number of people with a specialized knowledge."
        },
        {
            id: 23,
            type: "grammar",
            question: "Identify the Tautology:",
            options: ["The free gift", "The expensive gift", "The large gift", "The red gift"],
            answer: 0,
            explanation: "A gift is by definition free; saying 'free gift' is redundant (a tautology)."
        },
        {
            id: 24,
            type: "synonym",
            question: "Synonym for **PRAGMATIC**:",
            options: ["Idealistic", "Practical", "Theoretical", "Dreamy"],
            answer: 1,
            explanation: "Pragmatic means dealing with things sensibly and realistically; practical."
        },
        {
            id: 25,
            type: "antonym",
            question: "Antonym for **LOQUACIOUS**:",
            options: ["Talkative", "Chatty", "Taciturn", "Wordy"],
            answer: 2,
            explanation: "Loquacious means tending to talk a great deal; Taciturn means reserved or uncommunicative in speech."
        }
    ]
};
