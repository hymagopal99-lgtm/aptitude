const VERBAL_DATA = {
    easy: [
        { id: 1, type: "spelling", question: "Select the correctly spelled word:", options: ["Dilemma", "Dillemma", "Dilema", "Dillema"], answer: 0, explanation: "Dilemma has one l and double m." },
        { id: 2, type: "vocabulary", question: "What is a 'Cygnet'?", options: ["A young swan", "A baby fish", "A type of ring", "A star"], answer: 0, explanation: "A young swan." },
        { id: 3, type: "grammar", question: "Identifying Adverbs: 'She sang beautifully.'", options: ["She", "sang", "beautifully", "none"], answer: 2, explanation: "Beautifully." },
        { id: 4, type: "analogy", question: "Scale : Fish :: Fur : ___", options: ["Bird", "Bear", "Snake", "Fish"], answer: 1, explanation: "Bear." },
        { id: 5, type: "phrase", question: "Meaning of 'Under the weather':", options: ["In the rain", "Feeling sick", "Under a cloud", "Sleeping"], answer: 1, explanation: "Feeling sick." },
        { id: 6, type: "synonym", question: "Synonym for **VAGUE**:", options: ["Clear", "Unclear", "Bright", "Sharp"], answer: 1, explanation: "Unclear." },
        { id: 7, type: "antonym", question: "Antonym for **COMMON**:", options: ["Ordinary", "Rare", "Cheap", "Simple"], answer: 1, explanation: "Rare." },
        { id: 8, type: "grammar", question: "Which represents the Future Continuous Tense?", options: ["I will play", "I will be playing", "I am playing", "I played"], answer: 1, explanation: "I will be playing." },
        { id: 9, type: "vocabulary", question: "A place where bees are kept:", options: ["Apiary", "Aviary", "Zoo", "Nest"], answer: 0, explanation: "Apiary." },
        { id: 10, type: "homophone", question: "Choose correct word: '___ go to the park.'", options: ["Lets", "Let's", "Lates", "Late"], answer: 1, explanation: "Let's." },
        { id: 11, type: "synonym", question: "Synonym for **HAZARD**:", options: ["Safety", "Danger", "Help", "Guard"], answer: 1, explanation: "Danger." },
        { id: 12, type: "antonym", question: "Antonym for **PRIVATE**:", options: ["Secret", "Public", "Personal", "Hidden"], answer: 1, explanation: "Public." },
        { id: 13, type: "logic", question: "Odd one out:", options: ["Car", "Bus", "Truck", "Airplane"], answer: 3, explanation: "Airplane." },
        { id: 14, type: "fill_blank", question: "Bread and butter ___ my favorite breakfast.", options: ["are", "is", "were", "have"], answer: 1, explanation: "is." },
        { id: 15, type: "vocabulary", question: "To 'Establish' means:", options: ["To destroy", "To set up", "To finish", "To move"], answer: 1, explanation: "To set up." },
        { id: 16, type: "grammar", question: "Plural of 'Mouse':", options: ["Mouses", "Mice", "Mouse", "Mices"], answer: 1, explanation: "Mice." },
        { id: 17, type: "synonym", question: "Synonym for **ENORMOUS**:", options: ["Tiny", "Massive", "Weak", "Soft"], answer: 1, explanation: "Massive." },
        { id: 18, type: "antonym", question: "Antonym for **IGNORE**:", options: ["Notice", "Avoid", "Miss", "Skip"], answer: 0, explanation: "Notice." },
        { id: 19, type: "fill_blank", question: "He is afraid ___ spiders.", options: ["of", "by", "with", "in"], answer: 0, explanation: "of." },
        { id: 20, type: "one_word", question: "A person who draws maps:", options: ["Photographer", "Cartographer", "Biographer", "Designer"], answer: 1, explanation: "Cartographer." },
        { id: 21, type: "analogy", question: "Cold : Shiver :: Hot : ___", options: ["Burn", "Sweat", "Ice", "Winter"], answer: 1, explanation: "Sweat." },
        { id: 22, type: "grammar", question: "Superlative of 'Good':", options: ["Goodest", "Better", "Best", "Most Good"], answer: 2, explanation: "Best." },
        { id: 23, type: "vocabulary", question: "Meaning of **LIBERTY**:", options: ["Slavery", "Freedom", "Money", "Work"], answer: 1, explanation: "Freedom." },
        { id: 24, type: "synonym", question: "Synonym for **ABANDON**:", options: ["Keep", "Leave", "Join", "Build"], answer: 1, explanation: "Leave." },
        { id: 25, type: "antonym", question: "Antonym for **VICTORY**:", options: ["Win", "Defeat", "Trophy", "Game"], answer: 1, explanation: "Defeat." }
    ],
    intermediate: [
        { id: 1, type: "phrasal_verb", question: "Meaning of 'Run out of':", options: ["To chase", "To have none left", "To jog outside", "To escape"], answer: 1, explanation: "To have none left." },
        { id: 2, type: "vocabulary", question: "Meaning of **AMBIGUOUS**:", options: ["Clear", "Open to more than one interpretation", "Large", "Tiny"], answer: 1, explanation: "Open to more than one interpretation." },
        { id: 3, type: "grammar", question: "Passive Voice: 'The cat ate the mouse.'", options: ["The mouse ate the cat.", "The mouse was eaten by the cat.", "The cat was eating.", "The mouse has eaten."], answer: 1, explanation: "The mouse was eaten by the cat." },
        { id: 4, type: "analogy", question: "Odometer : Distance :: Thermometer : ___", options: ["Height", "Temperature", "Weight", "Speed"], answer: 1, explanation: "Temperature." },
        { id: 5, type: "synonym", question: "Synonym for **COMPLACENT**:", options: ["Angry", "Smug", "Worried", "Humble"], answer: 1, explanation: "Smug." },
        { id: 6, type: "spelling", question: "Select correct spelling:", options: ["Broccoli", "Brocoli", "Broccolli", "Brocolli"], answer: 0, explanation: "Broccoli." },
        { id: 7, type: "idiom", question: "'To spill the beans' means:", options: ["To make a mess", "To reveal a secret", "To cook", "To plant seeds"], answer: 1, explanation: "To reveal a secret." },
        { id: 8, type: "grammar", question: "Usage: 'Many a man ___ done this.'", options: ["have", "has", "are", "were"], answer: 1, explanation: "has." },
        { id: 9, type: "vocabulary", question: "Fear of heights:", options: ["Agoraphobia", "Acrophobia", "Hydrophobia", "Arachnophobia"], answer: 1, explanation: "Acrophobia." },
        { id: 10, type: "antonym", question: "Antonym for **OBSOLETE**:", options: ["Old", "Current", "Broken", "Rare"], answer: 1, explanation: "Current." },
        { id: 11, type: "fill_blank", question: "The jury ___ divided in their opinion.", options: ["was", "were", "is", "has"], answer: 1, explanation: "were." },
        { id: 12, type: "one_word", question: "A speech made without preparation:", options: ["Debate", "Extempore", "Lecture", "Sermon"], answer: 1, explanation: "Extempore." },
        { id: 13, type: "synonym", question: "Synonym for **BENEVOLENT**:", options: ["Cruel", "Kind", "Rich", "Poor"], answer: 1, explanation: "Kind." },
        { id: 14, type: "correction", question: "Correction: 'One must keep his promises.'", options: ["One must keep one's promises.", "One must keep their promises.", "One must keep her promises.", "No change"], answer: 0, explanation: "One's promises." },
        { id: 15, type: "vocabulary", question: "Meaning of **EPHEMERAL**:", options: ["Lasting forever", "Lasting a very short time", "Magical", "Medical"], answer: 1, explanation: "Lasting a very short time." },
        { id: 16, type: "antonym", question: "Antonym for **ADVERSITY**:", options: ["Trouble", "Prosperity", "Enemy", "Failure"], answer: 1, explanation: "Prosperity." },
        { id: 17, type: "idiom", question: "'Barking up the wrong tree':", options: ["Chasing a cat", "Accusing the wrong person", "Cutting a tree", "Lost in forest"], answer: 1, explanation: "Accusing the wrong person." },
        { id: 18, type: "grammar", question: "Which contains a Gerund?", options: ["I like to swim.", "Swimming is fun.", "I swim daily.", "She swam fast."], answer: 1, explanation: "Swimming is fun." },
        { id: 19, type: "synonym", question: "Synonym for **INEVITABLE**:", options: ["Avoidable", "Unavoidable", "Uncertain", "Lucky"], answer: 1, explanation: "Unavoidable." },
        { id: 20, type: "phrase", question: "Meaning of 'Pro bono':", options: ["For profit", "For the public good (free)", "Professional", "Promotion"], answer: 1, explanation: "For the public good (free)." },
        { id: 21, type: "vocabulary", question: "A written declaration made on oath:", options: ["Letter", "Affidavit", "Notice", "Essay"], answer: 1, explanation: "Affidavit." },
        { id: 22, type: "analogy", question: "Cobbler : Shoe :: Carpenter : ___", options: ["Wood", "Furniture", "Paint", "Iron"], answer: 1, explanation: "Furniture." },
        { id: 23, type: "grammar", question: "Question Tag: 'She is lovely, ___?'", options: ["isn't she", "is she", "doesn't she", "wasn't she"], answer: 0, explanation: "isn't she." },
        { id: 24, type: "antonym", question: "Antonym for **PREDECESSOR**:", options: ["Ancestor", "Successor", "Employer", "Creator"], answer: 1, explanation: "Successor." },
        { id: 25, type: "word_origin", question: "Etymology of 'Tele':", options: ["Sound", "Far", "Eye", "Speak"], answer: 1, explanation: "Far." }
    ],
    tough: [
        { id: 1, type: "vocabulary", question: "Meaning of **PERFUNCTORY**:", options: ["Carried out with a minimum of effort", "Detailed", "Enthusiastic", "Perfect"], answer: 0, explanation: "Carried out with a minimum of effort." },
        { id: 2, type: "synonym", question: "Synonym for **ESURIENT**:", options: ["Certain", "Hungry", "Rich", "Sleepy"], answer: 1, explanation: "Hungry." },
        { id: 3, type: "antonym", question: "Antonym for **PUSILLANIMOUS**:", options: ["Cowardly", "Brave", "Small", "Weak"], answer: 1, explanation: "Brave." },
        { id: 4, type: "analogy", question: "PHILATELIST : STAMPS :: NUMISMATIST : ___", options: ["Numbers", "Coins", "Maps", "Books"], answer: 1, explanation: "Coins." },
        { id: 5, type: "sentence_completion", question: "The director's __________ style was a stark contrast to the ________ approach of his predecessor.", options: ["autocratic, dictatorial", "egalitarian, authoritarian", "loose, lax", "strict, rigid"], answer: 1, explanation: "egalitarian, authoritarian." },
        { id: 6, type: "grammar", question: "Identify the figure of speech: 'The wind howled in the night.'", options: ["Simile", "Metaphor", "Personification", "Hyperbole"], answer: 2, explanation: "Personification." },
        { id: 7, type: "vocabulary", question: "Meaning of **SYCOPHANT**:", options: ["A leader", "A flatterer used for gain", "A psycho", "A phantom"], answer: 1, explanation: "A flatterer used for gain." },
        { id: 8, type: "idiom", question: "'To cross the Rubicon':", options: ["To swim", "To take a decisive, irreversible step", "To travel abroad", "To change religion"], answer: 1, explanation: "To take a decisive, irreversible step." },
        { id: 9, type: "one_word", question: "Killing of a King:", options: ["Homicide", "Regicide", "Patricide", "Suicide"], answer: 1, explanation: "Regicide." },
        { id: 10, type: "reading_comp", question: "What is a 'Polemic'?", options: ["A support speech", "A strong verbal attack", "A type of disease", "A funny story"], answer: 1, explanation: "A strong verbal attack." },
        { id: 11, type: "synonym", question: "Synonym for **MAUDLIN**:", options: ["Happy", "Overly sentimental", "Angry", "Confused"], answer: 1, explanation: "Overly sentimental." },
        { id: 12, type: "antonym", question: "Antonym for **LUGUBRIOUS**:", options: ["Mournful", "Cheerful", "Dark", "Gloomy"], answer: 1, explanation: "Cheerful." },
        { id: 13, type: "grammar", question: "Which sentence uses the Subjunctive Mood?", options: ["I am a king.", "If I were a king, I would help.", "Was I a king?", "I will be king."], answer: 1, explanation: "If I were a king, I would help." },
        { id: 14, type: "vocabulary", question: "Meaning of **QUISLING**:", options: ["A trivia master", "A traitor or collaborator", "A loud person", "A fast runner"], answer: 1, explanation: "A traitor or collaborator." },
        { id: 15, type: "analogy", question: "EPHEMERAL : PERMANENT :: SURREPTITIOUS : ___", options: ["Sneaky", "Overt", "Hidden", "Secret"], answer: 1, explanation: "Overt." },
        { id: 16, type: "logic", question: "Statement: A < B, B < C. Conclusion:", options: ["A > C", "A = C", "A < C", "None"], answer: 2, explanation: "A < C." },
        { id: 17, type: "synonym", question: "Synonym for **VITUPERATE**:", options: ["Praise", "Blame/Insult", "Heal", "Operate"], answer: 1, explanation: "Blame/Insult." },
        { id: 18, type: "antonym", question: "Antonym for **SANGUINE**:", options: ["Optimistic", "Pessimistic", "Bloody", "Red"], answer: 1, explanation: "Pessimistic." },
        { id: 19, type: "phrase", question: "Meaning of 'Carte Blanche':", options: ["White wagon", "Complete freedom to act", "A French dish", "A blank map"], answer: 1, explanation: "Complete freedom to act." },
        { id: 20, type: "vocabulary", question: "Meaning of **NOSTRUM**:", options: ["A nose shape", "A favorite medicine/remedy (often ineffective)", "A platform", "A star"], answer: 1, explanation: "A favorite medicine/remedy (often ineffective)." },
        { id: 21, type: "grammar", question: "What is a 'Dangling Modifier'?", options: ["A type of earring", "A word modifying a missing subject", "An adjective", "A verb"], answer: 1, explanation: "A word modifying a missing subject." },
        { id: 22, type: "one_word", question: "Fear of foreigners:", options: ["Xenophobia", "Claustrophobia", "Hydrophobia", "Homophobia"], answer: 0, explanation: "Xenophobia." },
        { id: 23, type: "analogy", question: "LOGORRHEA : WORDS ::", options: ["Insomnia : Sleep", "Flood : Water", "Drought : Rain", "Hunger : Food"], answer: 1, explanation: "Flood : Water." },
        { id: 24, type: "synonym", question: "Synonym for **OBFUSCATE**:", options: ["Clarify", "Confuse", "Open", "Light"], answer: 1, explanation: "Confuse." },
        { id: 25, type: "antonym", question: "Antonym for **ALTRUISM**:", options: ["Selflessness", "Egoism", "Charity", "Kindness"], answer: 1, explanation: "Egoism." }
    ]
};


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


const questionsDataV2 = {
    easy: [
        {
            id: 1,
            type: "synonym",
            question: "Choose a synonym for: **GIFT**",
            options: ["Box", "Present", "Price", "Tag"],
            answer: 1,
            explanation: "A present is another word for a gift."
        },
        {
            id: 2,
            type: "antonym",
            question: "Choose an antonym for: **SHARP**",
            options: ["Blunt", "Pointed", "Knife", "Cut"],
            answer: 0,
            explanation: "Blunt is the opposite of sharp."
        },
        {
            id: 3,
            type: "fill_blank",
            question: "The teacher ___ to the students.",
            options: ["talk", "talks", "talking", "talked"],
            answer: 3,
            explanation: "Simple past 'talked' fits the complete sentence structure best without more context."
        },
        {
            id: 4,
            type: "vocabulary",
            question: "Which word means 'Very tired'?",
            options: ["Energetic", "Exhausted", "Hungry", "Bored"],
            answer: 1,
            explanation: "Exhausted means extremely tired."
        },
        {
            id: 5,
            type: "grammar",
            question: "___ apple a day keeps the doctor away.",
            options: ["A", "An", "The", "Two"],
            answer: 1,
            explanation: "'An' is used before vowel sounds (Apple)."
        },
        {
            id: 6,
            type: "synonym",
            question: "Synonym for: **QUIET**",
            options: ["Loud", "Silent", "Music", "Noisy"],
            answer: 1,
            explanation: "Silent means free from noise, same as Quiet."
        },
        {
            id: 7,
            type: "antonym",
            question: "Antonym for: **FRIEND**",
            options: ["Chum", "Pal", "Enemy", "Classmate"],
            answer: 2,
            explanation: "Enemy is the opposite of Friend."
        },
        {
            id: 8,
            type: "fill_blank",
            question: "They ___ playing football now.",
            options: ["is", "am", "are", "was"],
            answer: 2,
            explanation: "Present continuous 'are playing' matches 'now'."
        },
        {
            id: 9,
            type: "vocabulary",
            question: "A person who flies a plane is a:",
            options: ["Driver", "Pilot", "Captain", "Sailor"],
            answer: 1,
            explanation: "A pilot operates an aircraft."
        },
        {
            id: 10,
            type: "grammar",
            question: "He ___ breakfast at 8 AM yesterday.",
            options: ["eat", "eats", "ate", "eaten"],
            answer: 2,
            explanation: "Past tense of eat is 'ate'."
        },
        {
            id: 11,
            type: "synonym",
            question: "Synonym for: **SIMPLE**",
            options: ["Easy", "Hard", "Complex", "Rough"],
            answer: 0,
            explanation: "Simple means easily understood or done."
        },
        {
            id: 12,
            type: "antonym",
            question: "Antonym for: **WIDE**",
            options: ["Broad", "Narrow", "Long", "High"],
            answer: 1,
            explanation: "Narrow is the opposite of Wide."
        },
        {
            id: 13,
            type: "one_word",
            question: "A group of sheep is called a:",
            options: ["Pack", "Herd", "Flock", "Swarm"],
            answer: 2,
            explanation: "A flock is a group of sheep or birds."
        },
        {
            id: 14,
            type: "fill_blank",
            question: "Please turn ___ the lights.",
            options: ["of", "off", "out", "away"],
            answer: 1,
            explanation: "Turn 'off' the lights."
        },
        {
            id: 15,
            type: "spelling",
            question: "Choose correct spelling:",
            options: ["Beleive", "Believe", "Belive", "Beeleave"],
            answer: 1,
            explanation: "Believe follows the 'i before e' rule."
        },
        {
            id: 16,
            type: "grammar",
            question: "Identifying nouns: 'The dog ran fast.'",
            options: ["fast", "ran", "dog", "The"],
            answer: 2,
            explanation: "Dog is the noun (subject)."
        },
        {
            id: 17,
            type: "synonym",
            question: "Synonym for: **ANGRY**",
            options: ["Furious", "Happy", "Calm", "Sleepy"],
            answer: 0,
            explanation: "Furious means extremely angry."
        },
        {
            id: 18,
            type: "antonym",
            question: "Antonym for: **LOOSE**",
            options: ["Free", "Tight", "Lost", "Big"],
            answer: 1,
            explanation: "Tight is the opposite of Loose."
        },
        {
            id: 19,
            type: "analogy",
            question: "Hand : Finger :: Foot : ___",
            options: ["Leg", "Toe", "Shoe", "Walk"],
            answer: 1,
            explanation: "Fingers are on hands; toes are on feet."
        },
        {
            id: 20,
            type: "vocabulary",
            question: "He is a ___ boy.",
            options: ["brave", "bravery", "bravely", "braves"],
            answer: 0,
            explanation: "We need an adjective 'brave' to describe the noun 'boy'."
        },
        {
            id: 21,
            type: "fill_blank",
            question: "I have not seen him ___ Monday.",
            options: ["for", "since", "from", "at"],
            answer: 1,
            explanation: "Since is used with a specific point in time (Monday)."
        },
        {
            id: 22,
            type: "correction",
            question: "Correct sentence:",
            options: ["He do not like milk.", "He does not like milk.", "He don't like milk.", "He not like milk."],
            answer: 1,
            explanation: "Third person singular (He) uses 'does not'."
        },
        {
            id: 23,
            type: "synonym",
            question: "Synonym for: **VACANT**",
            options: ["Full", "Empty", "Occupied", "Busy"],
            answer: 1,
            explanation: "Vacant means empty or unoccupied."
        },
        {
            id: 24,
            type: "antonym",
            question: "Antonym for: **ARRIVAL**",
            options: ["Coming", "Departure", "Landing", "Entry"],
            answer: 1,
            explanation: "Departure is the opposite of Arrival."
        },
        {
            id: 25,
            type: "vocabulary",
            question: "The opposite of 'Junior' is:",
            options: ["Small", "Superior", "Senior", "Older"],
            answer: 2,
            explanation: "Senior is the rank opposite to Junior."
        }
    ],
    intermediate: [
        {
            id: 1,
            type: "synonym",
            question: "Synonym for **RELUCTANT**:",
            options: ["Eager", "Hesitant", "Willing", "Steady"],
            answer: 1,
            explanation: "Reluctant means unwilling and hesitant."
        },
        {
            id: 2,
            type: "antonym",
            question: "Antonym for **PROSPERITY**:",
            options: ["Wealth", "Poverty", "Success", "Luxury"],
            answer: 1,
            explanation: "Prosperity means success/wealth; Poverty is the state of being poor."
        },
        {
            id: 3,
            type: "idiom",
            question: "'To sit on the fence' means:",
            options: ["To relax", "To avoid making a decision", "To be in pain", "To watch a game"],
            answer: 1,
            explanation: "Sitting on the fence means hesitating between two sides or not deciding."
        },
        {
            id: 4,
            type: "one_word",
            question: "A solution for all difficulties or diseases:",
            options: ["Medicine", "Panacea", "Treatment", "Cure"],
            answer: 1,
            explanation: "Panacea is a universal remedy."
        },
        {
            id: 5,
            type: "grammar",
            question: "I look forward ___ you.",
            options: ["to see", "to seeing", "seeing", "see"],
            answer: 1,
            explanation: "The phrasal verb 'look forward to' is followed by a gerund (-ing)."
        },
        {
            id: 6,
            type: "synonym",
            question: "Synonym for **ADEQUATE**:",
            options: ["Insufficient", "Sufficient", "Poor", "Excessive"],
            answer: 1,
            explanation: "Adequate means satisfactory or acceptable in quality or quantity."
        },
        {
            id: 7,
            type: "antonym",
            question: "Antonym for **ARROGANT**:",
            options: ["Proud", "Humble", "Rude", "Vain"],
            answer: 1,
            explanation: "Humble implies a modest estimate of one's own importance, opposite of Arrogant."
        },
        {
            id: 8,
            type: "fill_blank",
            question: "He was accused ___ theft.",
            options: ["of", "for", "with", "in"],
            answer: 0,
            explanation: "The correct preposition is 'accused of'."
        },
        {
            id: 9,
            type: "vocabulary",
            question: "Meaning of **DETERIORATE**:",
            options: ["Improve", "Worsen", "Strengthen", "Clean"],
            answer: 1,
            explanation: "Deteriorate means to become progressively worse."
        },
        {
            id: 10,
            type: "grammar",
            question: "Unless you work hard, you ___ succeed.",
            options: ["will", "will not", "can", "should"],
            answer: 1,
            explanation: "'Unless' means 'if not'. 'If you do not work hard, you will not succeed'."
        },
        {
            id: 11,
            type: "synonym",
            question: "Synonym for **GENUINE**:",
            options: ["Fake", "Authentic", "Artificial", "False"],
            answer: 1,
            explanation: "Genuine means truly what something is said to be; authentic."
        },
        {
            id: 12,
            type: "antonym",
            question: "Antonym for **CRUEL**:",
            options: ["Savage", "Kind", "Wicked", "Brutal"],
            answer: 1,
            explanation: "Kind is the opposite of Cruel."
        },
        {
            id: 13,
            type: "fill_blank",
            question: "The meeting was called ___ due to rain.",
            options: ["on", "off", "out", "away"],
            answer: 1,
            explanation: "'Call off' means to cancel."
        },
        {
            id: 14,
            type: "idiom",
            question: "'Once in a blue moon' means:",
            options: ["Frequently", "Rarely", "Never", "Every month"],
            answer: 1,
            explanation: "It happens very rarely."
        },
        {
            id: 15,
            type: "spelling",
            question: "Select correct spelling:",
            options: ["Embarrass", "Embarass", "Emberrass", "Embaras"],
            answer: 0,
            explanation: "Embarrass has double r and double s."
        },
        {
            id: 16,
            type: "vocabulary",
            question: "A government by the people:",
            options: ["Monarchy", "Democracy", "Autocracy", "Theocracy"],
            answer: 1,
            explanation: "Democracy is government by the whole population."
        },
        {
            id: 17,
            type: "jumbled",
            question: "Arrange: not / glitter / that / gold / is / all / s.",
            options: ["All that glitters is not gold.", "Not all that glitters is gold.", "All is not gold that glitters.", "Gold is not all that glitters."],
            answer: 0,
            explanation: "The famous proverb is 'All that glitters is not gold'."
        },
        {
            id: 18,
            type: "synonym",
            question: "Synonym for **HOSTILE**:",
            options: ["Friendly", "Aggressive", "Welcoming", "Kind"],
            answer: 1,
            explanation: "Hostile means showing or feeling opposition or dislike; unfriendly; aggressive."
        },
        {
            id: 19,
            type: "grammar",
            question: "Either of the two boys ___ eligible.",
            options: ["is", "are", "were", "have"],
            answer: 0,
            explanation: "'Either' uses a singular verb."
        },
        {
            id: 20,
            type: "antonym",
            question: "Antonym for **DILIGENT**:",
            options: ["Lazy", "Hardworking", "Active", "Careful"],
            answer: 0,
            explanation: "Diligent means having constant effort; Lazy is the opposite."
        },
        {
            id: 21,
            type: "analogy",
            question: "Doctor : Hospital :: Teacher : ___",
            options: ["School", "Court", "Field", "Office"],
            answer: 0,
            explanation: "A doctor works in a hospital; a teacher works in a school."
        },
        {
            id: 22,
            type: "fill_blank",
            question: "It has been raining ___ morning.",
            options: ["for", "since", "from", "by"],
            answer: 1,
            explanation: "Since is used for the starting point of time."
        },
        {
            id: 23,
            type: "vocabulary",
            question: "Fear of closed spaces:",
            options: ["Acrophobia", "Claustrophobia", "Hydrophobia", "Xenophobia"],
            answer: 1,
            explanation: "Claustrophobia is the fear of confined places."
        },
        {
            id: 24,
            type: "correction",
            question: "Correction: 'He is senior than me.'",
            options: ["He is senior to me.", "He is senior from me.", "He is senior over me.", "He is more senior than me."],
            answer: 0,
            explanation: "Adjectives ending in 'ior' (senior, junior) take 'to', not 'than'."
        },
        {
            id: 25,
            type: "synonym",
            question: "Synonym for **CONSENT**:",
            options: ["Refuse", "Agree", "Deny", "Fight"],
            answer: 1,
            explanation: "Consent means permission for something to happen or agreement to do something."
        }
    ],
    tough: [
        {
            id: 1,
            type: "vocabulary",
            question: "Meaning of **ICONOCLAST**:",
            options: ["A person who attacks cherished beliefs", "A person who paints icons", "A religious leader", "A conformist"],
            answer: 0,
            explanation: "An iconoclast attacks settled beliefs or institutions."
        },
        {
            id: 2,
            type: "analogy",
            question: "LION : PRIDE :: WOLF : ___",
            options: ["Pack", "Herd", "Flock", "Swarm"],
            answer: 0,
            explanation: "A group of lions is a pride; a group of wolves is a pack."
        },
        {
            id: 3,
            type: "synonym",
            question: "Synonym for **OBSEQUIOUS**:",
            options: ["Domineering", "Sycophantic", "Confident", "Rude"],
            answer: 1,
            explanation: "Obsequious means obedient or attentive to an excessive or servile degree (sycophantic)."
        },
        {
            id: 4,
            type: "antonym",
            question: "Antonym for **CAPRICIOUS**:",
            options: ["Fickle", "Stable", "Volatile", "Impulsive"],
            answer: 1,
            explanation: "Capricious means given to sudden changes of mood or behavior; Stable/Consistent is the opposite."
        },
        {
            id: 5,
            type: "sentence_completion",
            question: "Though he was usually __________, today he was surprisingly __________.",
            options: ["calm, quiet", "talkative, loquacious", "diffident, assertive", "angry, furious"],
            answer: 2,
            explanation: "The word 'Though' and 'surprisingly' implies a contrast. Diffident (shy) vs Assertive (confident) provides that contrast."
        },
        {
            id: 6,
            type: "vocabulary",
            question: "Meaning of **ENERVATE**:",
            options: ["To energize", "To weaken", "To excite", "To strengthen"],
            answer: 1,
            explanation: "Enervate means to cause someone to feel drained of energy or vitality; weaken."
        },
        {
            id: 7,
            type: "reading_comp",
            question: "Passage: 'A subtle nuance of the law is often lost in broad interpretations.' \nImplies:",
            options: ["Laws should be broad.", "Details matter but are often missed.", "Laws are useless.", "Judges are wrong."],
            answer: 1,
            explanation: "The sentence states that subtle details (nuance) are lost when interpreted broadly."
        },
        {
            id: 8,
            type: "one_word",
            question: "The study of coins:",
            options: ["Philately", "Numismatics", "Anthropology", "Zoology"],
            answer: 1,
            explanation: "Numismatics is the study or collection of currency, including coins."
        },
        {
            id: 9,
            type: "synonym",
            question: "Synonym for **PUGNACIOUS**:",
            options: ["Peaceful", "Combative", "Lazy", "Friendly"],
            answer: 1,
            explanation: "Pugnacious means eager or quick to argue, quarrel, or fight."
        },
        {
            id: 10,
            type: "grammar",
            question: "Identify the correct usage:",
            options: ["Between you and I", "Between you and me", "Between we", "Between I and you"],
            answer: 1,
            explanation: "Prepositions (between) are followed by objective case pronouns (me), not subjective (I)."
        },
        {
            id: 11,
            type: "vocabulary",
            question: "Meaning of **SOPORIFIC**:",
            options: ["Exciting", "Sleep-inducing", "Painful", "Active"],
            answer: 1,
            explanation: "Soporific means tending to induce drowsiness or sleep."
        },
        {
            id: 12,
            type: "analogy",
            question: "INDIGENT : WEALTHY ::",
            options: ["Angry : Rich", "Native : Local", "Gauche : Graceful", "Left : Right"],
            answer: 2,
            explanation: "Indigent (poor) is opposite to Wealthy. Gauche (socially awkward) is opposite to Graceful."
        },
        {
            id: 13,
            type: "sentence_completion",
            question: "His ________ speeches were often dismissed as mere ________.",
            options: ["long, brevity", "passionate, emotion", "grandiloquent, bombast", "short, length"],
            answer: 2,
            explanation: "Grandiloquent means pompous/extravagant in language, style, or manner. Bombast is high-sounding language with little meaning."
        },
        {
            id: 14,
            type: "antonym",
            question: "Antonym for **LUCID**:",
            options: ["Clear", "Confused", "Bright", "Transparent"],
            answer: 1,
            explanation: "Lucid means expressed clearly. Confused/Unclear is the opposite."
        },
        {
            id: 15,
            type: "idiom",
            question: "To 'Cast aspersions' means:",
            options: ["To praise", "To criticize damagingly", "To throw stones", "To clean up"],
            answer: 1,
            explanation: "To cast aspersions is to make critical or damaging remarks."
        },
        {
            id: 16,
            type: "synonym",
            question: "Synonym for **EQUANIMITY**:",
            options: ["Anxiety", "Composure", "Excitement", "Fear"],
            answer: 1,
            explanation: "Equanimity is mental calmness, composure, and evenness of temper."
        },
        {
            id: 17,
            type: "one_word",
            question: "One who hates mankind:",
            options: ["Philanthropist", "Misanthrope", "Misogynist", "Altruist"],
            answer: 1,
            explanation: "A Misanthrope is a person who dislikes humankind."
        },
        {
            id: 18,
            type: "grammar",
            question: "Find the error: 'No sooner had I arrived when the train left.'",
            options: ["No sooner", "had I arrived", "when", "left"],
            answer: 2,
            explanation: "'No sooner' is always followed by 'than', not 'when'. Correct: 'No sooner had I arrived than...'."
        },
        {
            id: 19,
            type: "vocabulary",
            question: "Meaning of **EPITOME**:",
            options: ["A long story", "A perfect example", "A summary", "A flaw"],
            answer: 1,
            explanation: "Epitome is a person or thing that is a perfect example of a particular quality or type."
        },
        {
            id: 20,
            type: "analogy",
            question: "ARCHIPELAGO : ISLAND ::",
            options: ["Forest : Grove", "Constellation : Star", "Garden : Flower", "Bouquet : Rose"],
            answer: 1,
            explanation: "An archipelago is a group of islands; a constellation is a group of stars."
        },
        {
            id: 21,
            type: "synonym",
            question: "Synonym for **TRUCULENT**:",
            options: ["Peaceful", "Aggressive", "Kind", "Shy"],
            answer: 1,
            explanation: "Truculent means eager or quick to argue or fight; aggressively defiant."
        },
        {
            id: 22,
            type: "antonym",
            question: "Antonym for **PAUCITY**:",
            options: ["Scarcity", "Abundance", "Lack", "Few"],
            answer: 1,
            explanation: "Paucity means the presence of something only in small or insufficient quantities; Abundance is the opposite."
        },
        {
            id: 23,
            type: "idiom",
            question: "'To eat humble pie' means:",
            options: ["To eat dessert", "To apologize humbly", "To be hungry", "To cook"],
            answer: 1,
            explanation: "To eat humble pie is to make a humble apology and accept humiliation."
        },
        {
            id: 24,
            type: "vocabulary",
            question: "Meaning of **PREVARICATE**:",
            options: ["To tell the truth", "To lie or evade", "To prevent", "To prepare"],
            answer: 1,
            explanation: "Prevaricate means to speak or act in an evasive way."
        },
        {
            id: 25,
            type: "logic",
            question: "Syllogism: All men are mortal. Socrates is a man. Therefore:",
            options: ["Socrates is immortal", "Socrates is mortal", "Socrates is a god", "No conclusion"],
            answer: 1,
            explanation: "Classic deductive reasoning. If A->B and C is A, then C->B."
        }
    ]
};


const VERBAL_ALL_SETS = { v3: VERBAL_DATA, v1: questionsDataV1, v2: questionsDataV2 };