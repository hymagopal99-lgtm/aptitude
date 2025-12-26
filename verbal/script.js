document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const screens = {
        welcome: document.getElementById('welcome-screen'),
        quiz: document.getElementById('quiz-screen'),
        pause: document.getElementById('pause-screen'),
        result: document.getElementById('result-screen'),
        answers: document.getElementById('answers-screen')
    };

    const buttons = {
        levels: document.querySelectorAll('.level-btn'),
        start: document.getElementById('start-btn'),
        pause: document.getElementById('pause-btn'),
        resume: document.getElementById('resume-btn'),
        save: document.getElementById('save-btn'),
        exit: document.getElementById('exit-btn'),
        viewAnswers: document.getElementById('view-answers-btn'),
        restart: document.getElementById('restart-btn'),
        backToResults: document.getElementById('back-to-results-btn'),
        pauseHome: document.getElementById('pause-home-btn') // Home button in pause menu
    };

    const displays = {
        usernameInput: document.getElementById('username'),
        time: document.getElementById('time-display'),
        currentQ: document.getElementById('current-q'),
        totalQ: document.getElementById('total-q'),
        questionText: document.getElementById('question-text'),
        optionsContainer: document.getElementById('options-container'),
        finalScore: document.getElementById('final-score'),
        totalScore: document.getElementById('total-score'),
        answersList: document.getElementById('answers-list'),
        questionSetSelect: document.getElementById('question-set')
    };

    // --- State ---
    let state = {
        username: '',
        level: null,
        currentQuestionIndex: 0,
        userAnswers: [], // Array of indices
        startTime: null,
        timerInterval: null,
        elapsedSeconds: 0,
        isPaused: false
    };

    let currentQuestions = [];

    // --- Event Listeners ---

    // Level Selection
    buttons.levels.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.levels.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            state.level = btn.dataset.level;
            checkStartValidity();
        });
    });

    displays.usernameInput.addEventListener('input', (e) => {
        state.username = e.target.value.trim();
        checkStartValidity();
    });

    buttons.start.addEventListener('click', startQuiz);
    buttons.pause.addEventListener('click', togglePause);
    buttons.resume.addEventListener('click', togglePause);
    buttons.save.addEventListener('click', saveProgress);
    buttons.exit.addEventListener('click', exitQuiz);
    buttons.viewAnswers.addEventListener('click', showAnswerKey);
    buttons.restart.addEventListener('click', () => location.reload()); // Simple reload for now
    buttons.backToResults.addEventListener('click', () => switchScreen('result'));
    buttons.pauseHome.addEventListener('click', () => location.reload()); // Exit to home


    // --- Functions ---

    function checkStartValidity() {
        if (state.username && state.level) {
            buttons.start.removeAttribute('disabled');
        } else {
            buttons.start.setAttribute('disabled', 'true');
        }
    }

    function switchScreen(screenName) {
        Object.values(screens).forEach(s => s.classList.remove('active', 'hidden'));
        // Special case for pause overlay
        if (screenName === 'pause') {
            screens.quiz.classList.add('active'); // Keep quiz visible behind
            screens.pause.classList.remove('hidden');
        } else {
            screens.pause.classList.add('hidden');
            screens[screenName].classList.add('active');
        }
    }

    function startQuiz() {
        // Determine which data to use
        let selectedData = questionsData; // Default to new (Set 3)
        if (displays.questionSetSelect) {
            const val = displays.questionSetSelect.value;
            if (val === 'backup1') {
                if (typeof questionsDataV1 !== 'undefined') {
                    selectedData = questionsDataV1;
                } else {
                    alert("Backup Set 1 not found!");
                    return;
                }
            } else if (val === 'backup2') {
                if (typeof questionsDataV2 !== 'undefined') {
                    selectedData = questionsDataV2;
                } else {
                    alert("Backup Set 2 not found!");
                    return;
                }
            }
        }

        // Load questions based on level
        if (!selectedData[state.level]) {
            alert("No questions found for this level!");
            return;
        }
        currentQuestions = selectedData[state.level];
        // Reset state
        state.currentQuestionIndex = 0;
        state.userAnswers = new Array(currentQuestions.length).fill(null);
        state.elapsedSeconds = 0;

        // Update UI
        displays.totalQ.innerText = currentQuestions.length;

        switchScreen('quiz');
        startTimer();
        loadQuestion(0);
    }

    function startTimer() {
        if (state.timerInterval) clearInterval(state.timerInterval);
        state.timerInterval = setInterval(() => {
            if (!state.isPaused) {
                state.elapsedSeconds++;
                updateTimerDisplay();
            }
        }, 1000);
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(state.elapsedSeconds / 60);
        const seconds = state.elapsedSeconds % 60;
        displays.time.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    function loadQuestion(index) {
        if (index >= currentQuestions.length) {
            finishQuiz();
            return;
        }

        const q = currentQuestions[index];
        displays.currentQ.innerText = index + 1;
        displays.questionText.innerText = q.question;
        displays.optionsContainer.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            if (state.userAnswers[index] === idx) {
                btn.classList.add('selected');
            }
            btn.onclick = () => selectOption(index, idx);
            displays.optionsContainer.appendChild(btn);
        });
    }

    function selectOption(qIndex, optionIndex) {
        state.userAnswers[qIndex] = optionIndex;
        // Visual update
        const opts = displays.optionsContainer.children;
        for (let i = 0; i < opts.length; i++) {
            opts[i].classList.remove('selected');
        }
        opts[optionIndex].classList.add('selected');

        // Auto move to next after short delay
        setTimeout(() => {
            state.currentQuestionIndex++;
            loadQuestion(state.currentQuestionIndex);
        }, 300);
    }

    function togglePause() {
        state.isPaused = !state.isPaused;
        if (state.isPaused) {
            switchScreen('pause');
        } else {
            screens.pause.classList.add('hidden'); // Hide overlay
        }
    }

    function saveProgress() {
        const data = {
            username: state.username,
            level: state.level,
            currentQuestionIndex: state.currentQuestionIndex,
            userAnswers: state.userAnswers,
            elapsedSeconds: state.elapsedSeconds
        };
        localStorage.setItem('verbalAptitudeSave', JSON.stringify(data));
        alert('Progress Saved!');
    }

    function exitQuiz() {
        if (confirm("Are you sure you want to exit? All progress will be lost.")) {
            location.reload();
        }
    }

    function finishQuiz() {
        clearInterval(state.timerInterval);
        calculateScore();
        switchScreen('result');
    }

    function calculateScore() {
        let score = 0;
        currentQuestions.forEach((q, idx) => {
            if (state.userAnswers[idx] === q.answer) {
                score++;
            }
        });
        displays.finalScore.innerText = score;
        displays.totalScore.innerText = currentQuestions.length;
    }

    function showAnswerKey() {
        const list = displays.answersList;
        list.innerHTML = '';

        currentQuestions.forEach((q, idx) => {
            const userAnsIdx = state.userAnswers[idx];
            const isCorrect = userAnsIdx === q.answer;

            const div = document.createElement('div');
            div.className = `answer-item ${isCorrect ? 'correct' : 'incorrect'}`;

            const userAnsText = userAnsIdx !== null ? q.options[userAnsIdx] : "Unanswered";
            const correctAnsText = q.options[q.answer];

            div.innerHTML = `
                <div class="answer-question">Q${idx + 1}: ${q.question}</div>
                <div class="answer-detail">
                    Your Answer: <span class="${isCorrect ? 'correct-text' : 'wrong-text'}">${userAnsText}</span>
                    <br>
                    Correct Answer: <span class="correct-text">${correctAnsText}</span>
                </div>
                <div class="answer-detail" style="margin-top: 10px; font-style: italic;">
                    <strong>Explanation:</strong> ${q.explanation}
                </div>
            `;
            list.appendChild(div);
        });

        switchScreen('answers');
    }

    // Load saved data check (Optional enhancement)
    // const saved = localStorage.getItem('verbalAptitudeSave');
    // if(saved) { ... }
});
