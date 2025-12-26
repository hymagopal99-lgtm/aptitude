const questionsData = {
    easy: [
        {
            id: 1,
            type: "spelling",
            question: "Select the correctly spelled word:",
            options: ["Dilemma", "Dillemma", "Dilema", "Dillema"],
            answer: 0,
            explanation: "Dilemma has one l and double m."
        },
        {
            id: 2,
            type: "vocabulary",
            question: "What is a 'Cygnet'?",
            options: ["A young swan", "A baby fish", "A type of ring", "A star"],
            answer: 0,
            explanation: "A cygnet is a young swan."
        },
        {
            id: 3,
            type: "grammar",
            question: "Identifying Adverbs: 'She sang beautifully.'",
            options: ["She", "sang", "beautifully", "none"],
            answer: 2,
            explanation: "Beautifully describes how she sang (verb modifier)."
        },
        {
            id: 4,
            type: "analogy",
            question: "Scale : Fish :: Fur : ___",
            options: ["Bird", "Bear", "Snake", "Fish"],
            answer: 1,
            explanation: "Fish have scales; bears have fur."
        },
        {
            id: 5,
            type: "phrase",
            question: "Meaning of 'Under the weather':",
            options: ["In the rain", "Feeling sick", "Under a cloud", "Sleeping"],
            answer: 1,
            explanation: "To feel under the weather is to feel unwell."
        },
        {
            id: 6,
            type: "synonym",
            question: "Synonym for **VAGUE**:",
            options: ["Clear", "Unclear", "Bright", "Sharp"],
            answer: 1,
            explanation: "Vague means of uncertain, indefinite, or unclear character or meaning."
        },
        {
            id: 7,
            type: "antonym",
            question: "Antonym for **COMMON**:",
            options: ["Ordinary", "Rare", "Cheap", "Simple"],
            answer: 1,
            explanation: "Rare is the opposite of Common."
        },
        {
            id: 8,
            type: "grammar",
            question: "Which represents the Future Continuous Tense?",
            options: ["I will play", "I will be playing", "I am playing", "I played"],
            answer: 1,
            explanation: "'Will be playing' is the future continuous form."
        },
        {
            id: 9,
            type: "vocabulary",
            question: "A place where bees are kept:",
            options: ["Apiary", "Aviary", "Zoo", "Nest"],
            answer: 0,
            explanation: "An apiary is a collection of beehives."
        },
        {
            id: 10,
            type: "homophone",
            question: "Choose correct word: '___ go to the park.'",
            options: ["Lets", "Let's", "Lates", "Late"],
            answer: 1,
            explanation: "'Let's' is the contraction for 'Let us'."
        },
        {
            id: 11,
            type: "synonym",
            question: "Synonym for **HAZARD**:",
            options: ["Safety", "Danger", "Help", "Guard"],
            answer: 1,
            explanation: "Hazard means a danger or risk."
        },
        {
            id: 12,
            type: "antonym",
            question: "Antonym for **PRIVATE**:",
            options: ["Secret", "Public", "Personal", "Hidden"],
            answer: 1,
            explanation: "Public is the opposite of Private."
        },
        {
            id: 13,
            type: "logic",
            question: "Odd one out:",
            options: ["Car", "Bus", "Truck", "Airplane"],
            answer: 3,
            explanation: "Airplane travels by air; others by road."
        },
        {
            id: 14,
            type: "fill_blank",
            question: "Bread and butter ___ my favorite breakfast.",
            options: ["are", "is", "were", "have"],
            answer: 1,
            explanation: "Bread and butter is considered a single idea/dish, taking a singular verb."
        },
        {
            id: 15,
            type: "vocabulary",
            question: "To 'Establish' means:",
            options: ["To destroy", "To set up", "To finish", "To move"],
            answer: 1,
            explanation: "Establish means to set up on a firm or permanent basis."
        },
        {
            id: 16,
            type: "grammar",
            question: "Plural of 'Mouse':",
            options: ["Mouses", "Mice", "Mouse", "Mices"],
            answer: 1,
            explanation: "The irregular plural of mouse is mice."
        },
        {
            id: 17,
            type: "synonym",
            question: "Synonym for **ENORMOUS**:",
            options: ["Tiny", "Massive", "Weak", "Soft"],
            answer: 1,
            explanation: "Enormous and Massive both mean very large."
        },
        {
            id: 18,
            type: "antonym",
            question: "Antonym for **IGNORE**:",
            options: ["Notice", "Avoid", "Miss", "Skip"],
            answer: 0,
            explanation: "Notice is to pay attention to, opposite of Ignore."
        },
        {
            id: 19,
            type: "fill_blank",
            question: "He is afraid ___ spiders.",
            options: ["of", "by", "with", "in"],
            answer: 0,
            explanation: "The correct adjective phrase is 'afraid of'."
        },
        {
            id: 20,
            type: "one_word",
            question: "A person who draws maps:",
            options: ["Photographer", "Cartographer", "Biographer", "Designer"],
            answer: 1,
            explanation: "A Cartographer draws or produces maps."
        },
        {
            id: 21,
            type: "analogy",
            question: "Cold : Shiver :: Hot : ___",
            options: ["Burn", "Sweat", "Ice", "Winter"],
            answer: 1,
            explanation: "Being cold makes you shiver; being hot makes you sweat."
        },
        {
            id: 22,
            type: "grammar",
            question: "Superlative of 'Good':",
            options: ["Goodest", "Better", "Best", "Most Good"],
            answer: 2,
            explanation: "Good -> Better -> Best."
        },
        {
            id: 23,
            type: "vocabulary",
            question: "Meaning of **LIBERTY**:",
            options: ["Slavery", "Freedom", "Money", "Work"],
            answer: 1,
            explanation: "Liberty means the state of being free."
        },
        {
            id: 24,
            type: "synonym",
            question: "Synonym for **ABANDON**:",
            options: ["Keep", "Leave", "Join", "Build"],
            answer: 1,
            explanation: "Abandon means to leave or desert."
        },
        {
            id: 25,
            type: "antonym",
            question: "Antonym for **VICTORY**:",
            options: ["Win", "Defeat", "Trophy", "Game"],
            answer: 1,
            explanation: "Defeat is the opposite of Victory."
        }
    ],
    intermediate: [
        {
            id: 1,
            type: "phrasal_verb",
            question: "Meaning of 'Run out of':",
            options: ["To chase", "To have none left", "To jog outside", "To escape"],
            answer: 1,
            explanation: "Run out of means to use up the supply of something."
        },
        {
            id: 2,
            type: "vocabulary",
            question: "Meaning of **AMBIGUOUS**:",
            options: ["Clear", "Open to more than one interpretation", "Large", "Tiny"],
            answer: 1,
            explanation: "Ambiguous means having a double meaning or open to interpretation."
        },
        {
            id: 3,
            type: "grammar",
            question: "Passive Voice: 'The cat ate the mouse.'",
            options: ["The mouse ate the cat.", "The mouse was eaten by the cat.", "The cat was eating.", "The mouse has eaten."],
            answer: 1,
            explanation: "Object (mouse) + was + Past Participle (eaten) + by Subject (cat)."
        },
        {
            id: 4,
            type: "analogy",
            question: "Odometer : Distance :: Thermometer : ___",
            options: ["Height", "Temperature", "Weight", "Speed"],
            answer: 1,
            explanation: "An odometer measures distance; a thermometer measures temperature."
        },
        {
            id: 5,
            type: "synonym",
            question: "Synonym for **COMPLACENT**:",
            options: ["Angry", "Smug", "Worried", "Humble"],
            answer: 1,
            explanation: "Complacent means showing uncritical satisfaction with oneself; smug."
        },
        {
            id: 6,
            type: "spelling",
            question: "Select correct spelling:",
            options: ["Broccoli", "Brocoli", "Broccolli", "Brocolli"],
            answer: 0,
            explanation: "Broccoli has double c and single l."
        },
        {
            id: 7,
            type: "idiom",
            question: "'To spill the beans' means:",
            options: ["To make a mess", "To reveal a secret", "To cook", "To plant seeds"],
            answer: 1,
            explanation: "Spilling the beans means disclosing a secret."
        },
        {
            id: 8,
            type: "grammar",
            question: "Usage: 'Many a man ___ done this.'",
            options: ["have", "has", "are", "were"],
            answer: 1,
            explanation: "'Many a' is followed by a singular noun and singular verb."
        },
        {
            id: 9,
            type: "vocabulary",
            question: "Fear of heights:",
            options: ["Agoraphobia", "Acrophobia", "Hydrophobia", "Arachnophobia"],
            answer: 1,
            explanation: "Acrophobia is extreme or irrational fear of heights."
        },
        {
            id: 10,
            type: "antonym",
            question: "Antonym for **OBSOLETE**:",
            options: ["Old", "Current", "Broken", "Rare"],
            answer: 1,
            explanation: "Obsolete means no longer used; Current/Modern is the opposite."
        },
        {
            id: 11,
            type: "fill_blank",
            question: "The jury ___ divided in their opinion.",
            options: ["was", "were", "is", "has"],
            answer: 1,
            explanation: "When a collective noun (jury) acts individually (divided opinion), use plural verb."
        },
        {
            id: 12,
            type: "one_word",
            question: "A speech made without preparation:",
            options: ["Debate", "Extempore", "Lecture", "Sermon"],
            answer: 1,
            explanation: "Extempore is spoken or done without preparation."
        },
        {
            id: 13,
            type: "synonym",
            question: "Synonym for **BENEVOLENT**:",
            options: ["Cruel", "Kind", "Rich", "Poor"],
            answer: 1,
            explanation: "Benevolent means well meaning and kindly."
        },
        {
            id: 14,
            type: "correction",
            question: "Correction: 'One must keep his promises.'",
            options: ["One must keep one's promises.", "One must keep their promises.", "One must keep her promises.", "No change"],
            answer: 0,
            explanation: "The pronoun for 'One' is 'One's', not 'his' or 'their'."
        },
        {
            id: 15,
            type: "vocabulary",
            question: "Meaning of **EPHEMERAL** (Repeated concept, new context):",
            options: ["Lasting forever", "Lasting a very short time", "Magical", "Medical"],
            answer: 1,
            explanation: "Ephemeral means short-lived."
        },
        {
            id: 16,
            type: "antonym",
            question: "Antonym for **ADVERSITY**:",
            options: ["Trouble", "Prosperity", "Enemy", "Failure"],
            answer: 1,
            explanation: "Adversity is difficulty; Prosperity is success/good fortune."
        },
        {
            id: 17,
            type: "idiom",
            question: "'Barking up the wrong tree':",
            options: ["Chasing a cat", "Accusing the wrong person", "Cutting a tree", "Lost in forest"],
            answer: 1,
            explanation: "To bark up the wrong tree is to pursue a mistaken or misguided line of thought."
        },
        {
            id: 18,
            type: "grammar",
            question: "Which contains a Gerund?",
            options: ["I like to swim.", "Swimming is fun.", "I swim daily.", "She swam fast."],
            answer: 1,
            explanation: "Swimming acts as a noun (subject) here, making it a Gerund."
        },
        {
            id: 19,
            type: "synonym",
            question: "Synonym for **INEVITABLE**:",
            options: ["Avoidable", "Unavoidable", "Uncertain", "Lucky"],
            answer: 1,
            explanation: "Inevitable means certain to happen; unavoidable."
        },
        {
            id: 20,
            type: "phrase",
            question: "Meaning of 'Pro bono':",
            options: ["For profit", "For the public good (free)", "Professional", "Promotion"],
            answer: 1,
            explanation: "Pro bono means work undertaken without charge."
        },
        {
            id: 21,
            type: "vocabulary",
            question: "A written declaration made on oath:",
            options: ["Letter", "Affidavit", "Notice", "Essay"],
            answer: 1,
            explanation: "An affidavit is a written statement confirmed by oath."
        },
        {
            id: 22,
            type: "analogy",
            question: "Cobbler : Shoe :: Carpenter : ___",
            options: ["Wood", "Furniture", "Paint", "Iron"],
            answer: 1,
            explanation: "A cobbler makes/fixes shoes; a carpenter makes/fixes furniture."
        },
        {
            id: 23,
            type: "grammar",
            question: "Question Tag: 'She is lovely, ___?'",
            options: ["isn't she", "is she", "doesn't she", "wasn't she"],
            answer: 0,
            explanation: "Positive statement gets a negative tag."
        },
        {
            id: 24,
            type: "antonym",
            question: "Antonym for **PREDECESSOR**:",
            options: ["Ancestor", "Successor", "Employer", "Creator"],
            answer: 1,
            explanation: "Predecessor comes before; Successor comes after."
        },
        {
            id: 25,
            type: "word_origin",
            question: "Etymology of 'Tele' (as in Telephone):",
            options: ["Sound", "Far", "Eye", "Speak"],
            answer: 1,
            explanation: "Greek root 'Tele' means far or distant."
        }
    ],
    tough: [
        {
            id: 1,
            type: "vocabulary",
            question: "Meaning of **PERFUNCTORY**:",
            options: ["Carried out with a minimum of effort", "Detailed", "Enthusiastic", "Perfect"],
            answer: 0,
            explanation: "Perfunctory means carried out with little interest or care."
        },
        {
            id: 2,
            type: "synonym",
            question: "Synonym for **ESURIENT**:",
            options: ["Certain", "Hungry", "Rich", "Sleepy"],
            answer: 1,
            explanation: "Esurient means hungry or greedy."
        },
        {
            id: 3,
            type: "antonym",
            question: "Antonym for **PUSILLANIMOUS**:",
            options: ["Cowardly", "Brave", "Small", "Weak"],
            answer: 1,
            explanation: "Pusillanimous means showing a lack of courage; Brave is the opposite."
        },
        {
            id: 4,
            type: "analogy",
            question: "PHILATELIST : STAMPS :: NUMISMATIST : ___",
            options: ["Numbers", "Coins", "Maps", "Books"],
            answer: 1,
            explanation: "Philatelist collects stamps; Numismatist collects coins."
        },
        {
            id: 5,
            type: "sentence_completion",
            question: "The director's __________ style was a stark contrast to the ________ approach of his predecessor.",
            options: ["autocratic, dictatorial", "egalitarian, authoritarian", "loose, lax", "strict, rigid"],
            answer: 1,
            explanation: "Contrast is needed. Egalitarian (equal) vs Authoritarian (controlling)."
        },
        {
            id: 6,
            type: "grammar",
            question: "Identify the figure of speech: 'The wind howled in the night.'",
            options: ["Simile", "Metaphor", "Personification", "Hyperbole"],
            answer: 2,
            explanation: "Giving human qualities (howling) to an inanimate object (wind) is personification."
        },
        {
            id: 7,
            type: "vocabulary",
            question: "Meaning of **SYCOPHANT**:",
            options: ["A leader", "A flatterer used for gain", "A psycho", "A phantom"],
            answer: 1,
            explanation: "A sycophant acts obsequiously toward someone important to gain advantage."
        },
        {
            id: 8,
            type: "idiom",
            question: "'To cross the Rubicon':",
            options: ["To swim", "To take a decisive, irreversible step", "To travel abroad", "To change religion"],
            answer: 1,
            explanation: "Passing the point of no return."
        },
        {
            id: 9,
            type: "one_word",
            question: "Killing of a King:",
            options: ["Homicide", "Regicide", "Patricide", "Suicide"],
            answer: 1,
            explanation: "Regicide is the killing of a king."
        },
        {
            id: 10,
            type: "reading_comp",
            question: "Passage: 'His polemic against the government was scathing.' \nWhat is a 'Polemic'?",
            options: ["A support speech", "A strong verbal attack", "A type of disease", "A funny story"],
            answer: 1,
            explanation: "A polemic is a strong verbal or written attack on someone or something."
        },
        {
            id: 11,
            type: "synonym",
            question: "Synonym for **MAUDLIN**:",
            options: ["Happy", "Overly sentimental", "Angry", "Confused"],
            answer: 1,
            explanation: "Maudlin means self-pityingly or tearfully sentimental."
        },
        {
            id: 12,
            type: "antonym",
            question: "Antonym for **LUGUBRIOUS**:",
            options: ["Mournful", "Cheerful", "Dark", "Gloomy"],
            answer: 1,
            explanation: "Lugubrious means looking or sounding sad and dismal; Cheerful is the opposite."
        },
        {
            id: 13,
            type: "grammar",
            question: "Which sentence uses the Subjunctive Mood?",
            options: ["I am a king.", "If I were a king, I would help.", "Was I a king?", "I will be king."],
            answer: 1,
            explanation: "'If I were' expresses a hypothetical condition (subjunctive)."
        },
        {
            id: 14,
            type: "vocabulary",
            question: "Meaning of **QUISLING**:",
            options: ["A trivia master", "A traitor or collaborator", "A loud person", "A fast runner"],
            answer: 1,
            explanation: "A quisling is a traitor who collaborates with an enemy force."
        },
        {
            id: 15,
            type: "analogy",
            question: "EPHEMERAL : PERMANENT :: SURREPTITIOUS : ___",
            options: ["Sneaky", "Overt", "Hidden", "Secret"],
            answer: 1,
            explanation: "Antonyms. Ephemeral vs Permanent. Surreptitious (secret) vs Overt (open)."
        },
        {
            id: 16,
            type: "logic",
            question: "Statement: A < B, B < C. Conclusion:",
            options: ["A > C", "A = C", "A < C", "None"],
            answer: 2,
            explanation: "Transitive property of inequality."
        },
        {
            id: 17,
            type: "synonym",
            question: "Synonym for **VITUPERATE**:",
            options: ["Praise", "Blame/Insult", "Heal", "Operate"],
            answer: 1,
            explanation: "Vituperate means to blame or insult someone in strong language."
        },
        {
            id: 18,
            type: "antonym",
            question: "Antonym for **SANGUINE**:",
            options: ["Optimistic", "Pessimistic", "Bloody", "Red"],
            answer: 1,
            explanation: "Sanguine means optimistic, especially in bad situations; Pessimistic is the opposite."
        },
        {
            id: 19,
            type: "phrase",
            question: "Meaning of 'Carte Blanche':",
            options: ["White wagon", "Complete freedom to act", "A French dish", "A blank map"],
            answer: 1,
            explanation: "Carte blanche means full freedom or authority to act."
        },
        {
            id: 20,
            type: "vocabulary",
            question: "Meaning of **NOSTRUM**:",
            options: ["A nose shape", "A favorite medicine/remedy (often ineffective)", "A platform", "A star"],
            answer: 1,
            explanation: "A nostrum is a medicine prepared by an unqualified person, especially one that is not effective."
        },
        {
            id: 21,
            type: "grammar",
            question: "What is a 'Dangling Modifier'?",
            options: ["A type of earring", "A word modifying a missing subject", "An adjective", "A verb"],
            answer: 1,
            explanation: "A dangling modifier is a word or phrase that modifies a word not clearly stated in the sentence."
        },
        {
            id: 22,
            type: "one_word",
            question: "Fear of foreigners:",
            options: ["Xenophobia", "Claustrophobia", "Hydrophobia", "Homophobia"],
            answer: 0,
            explanation: "Xenophobia is dislike of or prejudice against people from other countries."
        },
        {
            id: 23,
            type: "analogy",
            question: "LOGORRHEA : WORDS ::",
            options: ["Insomnia : Sleep", "Flood : Water", "Drought : Rain", "Hunger : Food"],
            answer: 1,
            explanation: "Logorrhea is an excessive flow of words; Flood is an excessive flow of water."
        },
        {
            id: 24,
            type: "synonym",
            question: "Synonym for **OBFUSCATE**:",
            options: ["Clarify", "Confuse", "Open", "Light"],
            answer: 1,
            explanation: "Obfuscate means to bewilder or confuse."
        },
        {
            id: 25,
            type: "antonym",
            question: "Antonym for **ALTRUISM**:",
            options: ["Selflessness", "Egoism", "Charity", "Kindness"],
            answer: 1,
            explanation: "Altruism is concern for others; Egoism is concern for oneself."
        }
    ]
};
