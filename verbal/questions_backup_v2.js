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
