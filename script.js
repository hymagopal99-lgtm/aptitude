/* Global State */
const APP_STATE = {
    username: '',
    currentModule: null, // 'logical', 'verbal', 'numerical', 'abstract'
    currentSetId: 'v1', // Default to Classic V1
    currentLevel: 'easy',
    gameMode: 'sequential', // 'sequential' (default) or 'single_level'
    levelsOrder: ['easy', 'intermediate', 'tough'],
    levelIndex: 0,
    qIndex: 0,
    score: 0,
    userAnswers: [],
    timerSeconds: 0,
    levelStartTime: 0, // Track when current level started
    timerInterval: null,
    isPaused: false,
    lastScreen: null // Track which screen called review
};

const SET_NAMES = {
    v3: "Latest (Hardest V3)",
    v2: "Archive (Hard V2)",
    v1: "Classic (Original V1)"
};

/* DOM Elements */
const DOM = {
    screens: {
        welcome: document.getElementById('welcome-screen'),
        dashboard: document.getElementById('dashboard-screen'),
        setup: document.getElementById('setup-screen'),
        test: document.getElementById('test-screen'),
        'level-complete': document.getElementById('level-complete-screen'),
        result: document.getElementById('result-screen'),
        review: document.getElementById('review-screen')
    },
    inputName: document.getElementById('username-input'),
    btnStart: document.getElementById('btn-start-app'),
    btnResume: document.getElementById('btn-resume-app'),
    logout: document.getElementById('btn-logout'),
    displayUsername: document.getElementById('display-username'),

    // Setup Screen
    setupModuleName: document.getElementById('setup-module-name'),
    setSelection: document.getElementById('set-selection'),
    levelSelection: document.getElementById('level-selection'),
    btnStartChallenge: document.getElementById('btn-start-challenge'),
    btnBackDashboard: document.getElementById('btn-back-dashboard'),

    // Test Header
    moduleBadge: document.getElementById('current-module'),
    levelBadge: document.getElementById('current-level'),
    timer: document.getElementById('timer'),
    btnPause: document.getElementById('btn-pause'),
    btnSaveExit: document.getElementById('btn-save-exit'),

    // Question Area
    progressBar: document.getElementById('progress-bar'),
    qCurrent: document.getElementById('q-current'),
    qTotal: document.getElementById('q-total'),
    qType: document.getElementById('q-type'),
    qText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    btnQuit: document.getElementById('btn-quit'),
    btnBackToSetup: document.getElementById('btn-back-to-setup'),

    // Modal
    pauseModal: document.getElementById('pause-modal'),
    btnResumeGame: document.getElementById('btn-resume'),
    btnSaveModal: document.getElementById('btn-save-modal'),

    // Result
    finalScore: document.getElementById('final-score'),
    perfText: document.getElementById('performance-text'),
    btnReview: document.getElementById('btn-review'),
    btnDashboard: document.getElementById('btn-dashboard'),

    // Review
    reviewList: document.getElementById('review-list'),
    btnBackResult: document.getElementById('btn-back-result'),
    btnBackFromReview: document.getElementById('btn-back-from-review'),
    btnSetupFromReview: document.getElementById('btn-setup-from-review'),
    btnDashboardFromReview: document.getElementById('btn-dashboard-from-review'),

    // Level Complete Screen
    levelCompleteScreen: document.getElementById('level-complete-screen'),
    completedLevel: document.getElementById('completed-level'),
    levelScore: document.getElementById('level-score'),
    levelAccuracy: document.getElementById('level-accuracy'),
    levelTime: document.getElementById('level-time'),
    correctBar: document.getElementById('correct-bar'),
    incorrectBar: document.getElementById('incorrect-bar'),
    correctCount: document.getElementById('correct-count'),
    incorrectCount: document.getElementById('incorrect-count'),
    btnContinueNext: document.getElementById('btn-continue-next'),
    btnTryAnotherLevel: document.getElementById('btn-try-another-level'),
    btnReviewLevel: document.getElementById('btn-review-level'),
    btnBackLevelComplete: document.getElementById('btn-back-level-complete')
};

/* Init */
window.addEventListener('scroll', noScroll);
function noScroll() { window.scrollTo(0, 0); }

document.addEventListener('DOMContentLoaded', () => {
    checkSavedSession();
    setupEvents();
});

/* Navigation */
function showScreen(screenId) {
    Object.values(DOM.screens).forEach(s => {
        if (s) s.classList.remove('active');
    });

    const target = DOM.screens[screenId];
    if (target) {
        target.classList.add('active');

        // Trigger Dashboard updates
        if (screenId === 'dashboard') {
            updateDashboardStats();
        }
    } else {
        console.error("Screen not found:", screenId);
    }
}

function updateDashboardStats() {
    try {
        const username = APP_STATE.username;
        if (!username) return;

        const history = getUserHistory(username); // Returns array of level data

        const totalScore = history.reduce((acc, curr) => acc + (curr.score || 0), 0);
        const testsTaken = history.length;

        let avgAcc = 0;
        if (testsTaken > 0) {
            const totalAcc = history.reduce((acc, curr) => acc + (curr.accuracy || 0), 0);
            avgAcc = Math.round(totalAcc / testsTaken);
        }

        const elScore = document.getElementById('dash-total-score');
        const elTests = document.getElementById('dash-tests-taken');
        const elAcc = document.getElementById('dash-avg-accuracy');

        if (elScore) elScore.textContent = totalScore;
        if (elTests) elTests.textContent = testsTaken;
        if (elAcc) elAcc.textContent = avgAcc + "%";

    } catch (e) {
        console.error("Failed to update stats", e);
    }
}

/* Logic */
function setupEvents() {
    DOM.btnStart.addEventListener('click', () => {
        const name = DOM.inputName.value.trim();
        if (name) {
            APP_STATE.username = name;
            DOM.displayUsername.textContent = name;
            showScreen('dashboard');
        } else {
            DOM.inputName.style.borderColor = '#ef4444';
        }
    });

    DOM.inputName.addEventListener('input', () => DOM.inputName.style.borderColor = '');
    DOM.btnResume.addEventListener('click', loadSession);

    DOM.logout.addEventListener('click', () => {
        showScreen('welcome');
    });

    // Setup Game
    DOM.btnBackDashboard.addEventListener('click', () => showScreen('dashboard'));
    DOM.btnStartChallenge.addEventListener('click', startModule);

    // Game Controls
    DOM.btnPause.addEventListener('click', togglePause);
    DOM.btnResumeGame.addEventListener('click', togglePause);
    DOM.btnSaveExit.addEventListener('click', saveAndQuit);
    DOM.btnSaveModal.addEventListener('click', saveAndQuit);

    DOM.btnQuit.addEventListener('click', () => {
        if (confirm("Exit module? Progress will be lost.")) {
            clearInterval(APP_STATE.timerInterval);
            showScreen('setup');
        }
    });

    DOM.btnBackToSetup.addEventListener('click', () => {
        if (confirm("Go back to setup? Current test progress will be lost.")) {
            clearInterval(APP_STATE.timerInterval);
            showScreen('setup');
        }
    });

    // Result Controls
    DOM.btnDashboard.addEventListener('click', () => showScreen('dashboard'));
    DOM.btnReview.addEventListener('click', () => renderReview('result'));
    DOM.btnBackResult.addEventListener('click', () => showScreen('result'));

    // Additional Review Screen Navigation
    DOM.btnBackFromReview.addEventListener('click', () => {
        // Go back to level-complete if it was the source, otherwise to result
        if (APP_STATE.lastScreen === 'level-complete') {
            showScreen('level-complete');
        } else {
            showScreen('result');
        }
    });

    DOM.btnSetupFromReview.addEventListener('click', () => {
        clearInterval(APP_STATE.timerInterval);
        showScreen('setup');
    });

    DOM.btnDashboardFromReview.addEventListener('click', () => {
        clearInterval(APP_STATE.timerInterval);
        showScreen('dashboard');
    });

    // Level Complete Controls
    DOM.btnContinueNext.addEventListener('click', continueToNextLevel);
    DOM.btnTryAnotherLevel.addEventListener('click', () => {
        // Reset to setup screen to choose another level
        clearInterval(APP_STATE.timerInterval);
        showScreen('setup');
    });
    DOM.btnReviewLevel.addEventListener('click', () => renderReview('level-complete'));

    if (DOM.btnBackLevelComplete) {
        DOM.btnBackLevelComplete.addEventListener('click', () => {
            console.log('Back to Setup clicked from Level Complete');
            clearInterval(APP_STATE.timerInterval);
            showScreen('setup');
        });
    } else {
        console.error('btnBackLevelComplete button not found in DOM');
    }
}

/* Module Selection flow */
// New Flow: User selects LEVEL first, then MODULE
const ALL_MODULES = [
    { id: 'logical', name: 'Logical' },
    { id: 'verbal', name: 'Verbal' },
    { id: 'numerical', name: 'Numerical' },
    { id: 'abstract', name: 'Abstract' },
    { id: 'spatial', name: 'Spatial' },
    { id: 'mechanical', name: 'Mechanical' },
    { id: 'clerical', name: 'Clerical' },
    { id: 'quantitative', name: 'Quantitative' },
    { id: 'technical', name: 'Technical' },
    { id: 'personality', name: 'Personality' },
    { id: 'career', name: 'Career' }
];

window.selectMainCategory = function (level) {
    try {
        console.log("Selecting Level:", level);
        APP_STATE.currentLevel = level;

        // Label mapping
        let label = level === 'intermediate' ? 'Medium' : (level.charAt(0).toUpperCase() + level.slice(1));

        DOM.setupModuleName.textContent = `${label} Challenge`;

        // Render Modules as the "Sets"
        renderModuleSelection();

        // Show Setup
        showScreen('setup');
    } catch (e) {
        alert("Error: " + e.message);
        console.error(e);
    }
}

// Deprecated old selectModule, but treating as "start module" now
window.selectModule = function (moduleName) {
    // This is now "Start Test" basically
    startModule(moduleName);
};

function renderModuleSelection() {
    const container = DOM.setSelection;
    container.innerHTML = '';

    // We are pretending Modules are Sets here
    ALL_MODULES.forEach(mod => {
        const btn = document.createElement('button');
        btn.className = 'chip';
        btn.innerText = mod.name;

        btn.onclick = () => {
            // Start Test Immediately
            APP_STATE.currentModule = mod.id;
            // Ensure data is loaded (default v1)
            APP_STATE.currentSetId = 'v1';

            startModule();
        };
        container.appendChild(btn);
    });
}

// Old renderSetSelection replaced/unused or repurposed
function renderSetSelection(module) {
    // Legacy support or no-op
}

window.selectLevel = function (level) {
    // UI Update
    Array.from(DOM.levelSelection.children).forEach(c => {
        c.classList.remove('active');
        if (level === 'all' && c.innerText.includes('All')) c.classList.add('active');
        else if (c.innerText.toLowerCase().includes(level)) c.classList.add('active');
    });

    if (level === 'all') {
        APP_STATE.gameMode = 'sequential';
        APP_STATE.levelsOrder = ['easy', 'intermediate', 'tough'];
        APP_STATE.currentLevel = 'easy';
    } else {
        APP_STATE.gameMode = 'single_level';
        APP_STATE.currentLevel = level;
        APP_STATE.levelsOrder = [level];
    }
};

function startModule() {
    // Reset State
    APP_STATE.levelIndex = 0;
    APP_STATE.qIndex = 0;
    APP_STATE.score = 0;
    APP_STATE.userAnswers = [];
    APP_STATE.timerSeconds = 0;
    APP_STATE.levelStartTime = 0;
    APP_STATE.isPaused = false;

    // Check if data exists
    if (getQuestions().length === 0) {
        alert("This data set is empty or still loading. Please try another.");
        return;
    }

    // UI Update
    DOM.moduleBadge.textContent = APP_STATE.currentModule.charAt(0).toUpperCase() + APP_STATE.currentModule.slice(1);

    showScreen('test');
    runTimer();
    loadQuestion();
}

function getQuestions() {
    let dataStore;
    if (APP_STATE.currentModule === 'logical') dataStore = LOGICAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'verbal') dataStore = VERBAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'numerical') dataStore = NUMERICAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'abstract') dataStore = ABSTRACT_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'spatial') dataStore = SPATIAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'mechanical') dataStore = MECHANICAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'clerical') dataStore = CLERICAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'quantitative') dataStore = QUANTITATIVE_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'technical') dataStore = TECHNICAL_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'personality') dataStore = PERSONALITY_ALL_SETS[APP_STATE.currentSetId];
    else if (APP_STATE.currentModule === 'career') dataStore = CAREER_ALL_SETS[APP_STATE.currentSetId];

    if (!dataStore) return [];

    // Data store has keys 'easy', 'intermediate', 'tough'
    return dataStore[APP_STATE.currentLevel] || [];
}

function loadQuestion() {
    const questions = getQuestions();

    // Check if we finished the level
    if (APP_STATE.qIndex >= questions.length) {
        advanceLevel();
        return;
    }

    const q = questions[APP_STATE.qIndex];
    if (!q) { console.error("Question undefined"); advanceLevel(); return; }

    // Shuffle options to fix bias (requested by user)
    // We do this in-place so it works for all modules
    if (q.options && q.options.length > 1) {
        // 1. Get current correct answer string
        let currentCorrectIdx = q.correctIndex !== undefined ? q.correctIndex : q.answer;

        // Safety check
        if (currentCorrectIdx >= 0 && currentCorrectIdx < q.options.length) {
            const correctAnswerText = q.options[currentCorrectIdx];

            // 2. Shuffle options (Fisher-Yates)
            for (let i = q.options.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [q.options[i], q.options[j]] = [q.options[j], q.options[i]];
            }

            // 3. Update correct index to match new position
            q.correctIndex = q.options.indexOf(correctAnswerText);
        }
    }

    // Update Header
    DOM.levelBadge.textContent = APP_STATE.currentLevel.charAt(0).toUpperCase() + APP_STATE.currentLevel.slice(1);
    DOM.qCurrent.textContent = APP_STATE.qIndex + 1;
    DOM.qTotal.textContent = questions.length;
    DOM.qType.textContent = q.type || 'Question';

    // Progress
    const pct = ((APP_STATE.qIndex) / questions.length) * 100;
    DOM.progressBar.style.width = `${pct}%`;

    // Content
    DOM.qText.textContent = q.question || q.text;
    DOM.optionsContainer.innerHTML = '';

    (q.options || []).forEach((opt, idx) => {
        const btn = document.createElement('div');
        btn.className = 'option-card';
        btn.innerHTML = `<div class="option-marker">${String.fromCharCode(65 + idx)}</div> <div>${opt}</div>`;
        btn.onclick = () => handleAnswer(idx, btn);
        DOM.optionsContainer.appendChild(btn);
    });
}

function handleAnswer(idx, element) {
    if (element.classList.contains('disabled')) return;

    const questions = getQuestions();
    const q = questions[APP_STATE.qIndex];

    // Normalize correct index
    let cIdx = q.correctIndex !== undefined ? q.correctIndex : q.answer;

    const isCorrect = idx === cIdx;

    // Visual Feedback
    Array.from(DOM.optionsContainer.children).forEach(c => {
        c.style.pointerEvents = 'none';
        c.classList.add('disabled');
    });

    if (isCorrect) {
        element.classList.add('correct');
        APP_STATE.score++;
    } else {
        element.classList.add('incorrect');
        if (DOM.optionsContainer.children[cIdx]) {
            DOM.optionsContainer.children[cIdx].classList.add('correct');
        }
    }

    // Record
    APP_STATE.userAnswers.push({
        qIdx: APP_STATE.qIndex,
        qId: q.id,
        question: q.question || q.text,
        selectedOpt: q.options[idx],
        correctOpt: q.options[cIdx],
        isCorrect: isCorrect,
        explanation: q.explanation || q.solution,
        level: APP_STATE.currentLevel,
        set: SET_NAMES[APP_STATE.currentSetId]
    });

    setTimeout(() => {
        APP_STATE.qIndex++;
        loadQuestion();
    }, 1200);
}

function advanceLevel() {
    // Show level completion screen with stats
    showLevelComplete();
}

function continueToNextLevel() {
    APP_STATE.levelIndex++;
    if (APP_STATE.levelIndex >= APP_STATE.levelsOrder.length) {
        finishModule();
    } else {
        APP_STATE.currentLevel = APP_STATE.levelsOrder[APP_STATE.levelIndex];
        APP_STATE.qIndex = 0;
        APP_STATE.levelStartTime = APP_STATE.timerSeconds; // Mark when new level starts
        showScreen('test');
        loadQuestion();
    }
}

function showLevelComplete() {
    // Calculate level stats
    const levelAnswers = APP_STATE.userAnswers.filter(a => a.level === APP_STATE.currentLevel);
    const correct = levelAnswers.filter(a => a.isCorrect).length;
    const total = levelAnswers.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    // Calculate time for this level only
    const levelTimeSeconds = APP_STATE.timerSeconds - APP_STATE.levelStartTime;
    // Format time
    const m = Math.floor(APP_STATE.timerSeconds / 60).toString().padStart(2, '0');
    const s = (APP_STATE.timerSeconds % 60).toString().padStart(2, '0');

    // Update UI
    DOM.completedLevel.textContent = APP_STATE.currentLevel.charAt(0).toUpperCase() + APP_STATE.currentLevel.slice(1);
    DOM.levelScore.textContent = `${correct}/${total}`;
    DOM.levelAccuracy.textContent = `${accuracy}%`;
    DOM.levelTime.textContent = `${m}:${s}`;

    // Update progress bars
    const correctPercent = total > 0 ? (correct / total) * 100 : 0;
    const incorrectPercent = total > 0 ? ((total - correct) / total) * 100 : 0;

    DOM.correctBar.style.width = `${correctPercent}%`;
    DOM.incorrectBar.style.width = `${incorrectPercent}%`;
    DOM.correctCount.textContent = correct;
    DOM.incorrectCount.textContent = total - correct;

    // Save user data
    saveUserLevelData({
        username: APP_STATE.username,
        module: APP_STATE.currentModule,
        set: APP_STATE.currentSetId,
        level: APP_STATE.currentLevel,
        score: correct,
        total: total,
        accuracy: accuracy,
        timeSeconds: levelTimeSeconds,
        timestamp: new Date().toISOString(),
        answers: levelAnswers
    });


    // Show/hide buttons based on game mode
    if (APP_STATE.gameMode === 'sequential' && APP_STATE.levelIndex < APP_STATE.levelsOrder.length - 1) {
        // More levels to go in sequential mode
        DOM.btnContinueNext.style.display = 'inline-block';
        DOM.btnTryAnotherLevel.textContent = 'Try Different Level';
    } else {
        // Last level or single level mode
        DOM.btnContinueNext.style.display = 'none';
        DOM.btnTryAnotherLevel.textContent = 'Try Another Level';
    }

    // Show screen
    showScreen('level-complete');
}

function finishModule() {
    clearInterval(APP_STATE.timerInterval);
    showScreen('result');
    DOM.finalScore.textContent = APP_STATE.score;
    localStorage.removeItem('aptitude_save');
}

/* Timer */
function runTimer() {
    clearInterval(APP_STATE.timerInterval);
    APP_STATE.timerInterval = setInterval(() => {
        if (!APP_STATE.isPaused) {
            APP_STATE.timerSeconds++;
            const m = Math.floor(APP_STATE.timerSeconds / 60).toString().padStart(2, '0');
            const s = (APP_STATE.timerSeconds % 60).toString().padStart(2, '0');
            DOM.timer.textContent = `${m}:${s}`;
        }
    }, 1000);
}

function togglePause() {
    APP_STATE.isPaused = !APP_STATE.isPaused;
    if (APP_STATE.isPaused) {
        DOM.pauseModal.classList.add('active');
    } else {
        DOM.pauseModal.classList.remove('active');
    }
}

/* Save/Load */
function saveAndQuit() {
    localStorage.setItem('aptitude_save', JSON.stringify(APP_STATE));
    alert("Progress Saved.");
    clearInterval(APP_STATE.timerInterval);
    DOM.pauseModal.classList.remove('active');
    showScreen('welcome');
    checkSavedSession();
}

function checkSavedSession() {
    const saved = localStorage.getItem('aptitude_save');
    if (saved) {
        DOM.btnResume.disabled = false;
        DOM.btnResume.textContent = "Resume Previous Session";
    } else {
        DOM.btnResume.disabled = true;
    }
}

function loadSession() {
    const saved = JSON.parse(localStorage.getItem('aptitude_save'));
    if (saved) {
        Object.assign(APP_STATE, saved);

        DOM.inputName.value = APP_STATE.username;
        DOM.displayUsername.textContent = APP_STATE.username;

        if (APP_STATE.currentModule) {
            showScreen('test');
            runTimer();
            DOM.moduleBadge.textContent = APP_STATE.currentModule.charAt(0).toUpperCase() + APP_STATE.currentModule.slice(1);
            loadQuestion();
        } else {
            showScreen('dashboard');
        }
    }
}

/* Review */
function renderReview(fromScreen = 'result') {
    APP_STATE.lastScreen = fromScreen; // Store which screen called review
    showScreen('review');
    DOM.reviewList.innerHTML = '';

    APP_STATE.userAnswers.forEach((ans, i) => {
        const item = document.createElement('div');
        item.className = `review-item ${ans.isCorrect ? 'correct' : 'incorrect'}`;
        item.innerHTML = `
            <div class="review-q-text"><span style="opacity:0.6">[${ans.level.toUpperCase()}]</span> ${ans.question}</div>
            <div class="review-ans">
                <span style="color:${ans.isCorrect ? '#22c55e' : '#ef4444'}">You: ${ans.selectedOpt}</span>
                ${!ans.isCorrect ? `<span style="margin-left:10px; color:#22c55e">Correct: ${ans.correctOpt}</span>` : ''}
            </div>
            <div class="review-expl">${ans.explanation || ''}</div>
        `;
        DOM.reviewList.appendChild(item);
    });
}

/* User Data Management */
function saveUserLevelData(levelData) {
    // Get existing user history
    const userHistory = JSON.parse(localStorage.getItem('user_history') || '{}');

    // Initialize user if not exists
    if (!userHistory[levelData.username]) {
        userHistory[levelData.username] = [];
    }

    // Add level completion data
    userHistory[levelData.username].push(levelData);

    // Save back to localStorage
    localStorage.setItem('user_history', JSON.stringify(userHistory));

    console.log('User data saved:', levelData);
}

function getUserHistory(username) {
    const userHistory = JSON.parse(localStorage.getItem('user_history') || '{}');
    return userHistory[username] || [];
}

function getAllUsersData() {
    return JSON.parse(localStorage.getItem('user_history') || '{}');
}

/* Initialization & Event Wiring */
function init() {
    console.log("App Initializing...");

    // 1. Restore Session / User
    /* 
    const savedUser = localStorage.getItem('aptitude_user');
    if (savedUser) {
        APP_STATE.username = savedUser;
        if (DOM.displayUsername) DOM.displayUsername.textContent = savedUser;
        showScreen('dashboard');
    } else {
        showScreen('welcome');
    }
    */
    // Always show login (welcome) screen to provide controllers
    showScreen('welcome');

    // 2. Bind Events
    // Welcome Screen
    if (DOM.btnStart) {
        DOM.btnStart.onclick = () => {
            const name = DOM.inputName.value.trim();
            if (name) {
                APP_STATE.username = name;
                localStorage.setItem('aptitude_user', name);
                if (DOM.displayUsername) DOM.displayUsername.textContent = name;
                showScreen('dashboard');
            } else {
                alert("Please enter your name");
            }
        };
    }

    if (DOM.btnResume) DOM.btnResume.onclick = loadSession;
    if (DOM.logout) DOM.logout.onclick = () => {
        localStorage.removeItem('aptitude_user');
        window.location.reload();
    };

    // Dashboard / Setup
    if (DOM.btnBackDashboard) DOM.btnBackDashboard.onclick = () => showScreen('dashboard');

    // Start Challenge -> leads to Test
    if (DOM.btnStartChallenge) DOM.btnStartChallenge.onclick = startModule;

    // Test Screen
    const btnExit = document.getElementById('btn-exit-test');
    if (btnExit) btnExit.onclick = () => {
        if (confirm("Exit current test?")) {
            clearInterval(APP_STATE.timerInterval);
            APP_STATE.isPaused = false;
            showScreen('dashboard');
        }
    };

    const btnPause = document.getElementById('btn-pause-test');
    if (btnPause) btnPause.onclick = togglePause;

    // Pause Modal
    const btnResumeModal = document.getElementById('btn-resume-modal');
    if (btnResumeModal) btnResumeModal.onclick = togglePause;

    const btnSaveQuit = document.getElementById('btn-save-quit');
    if (btnSaveQuit) btnSaveQuit.onclick = saveAndQuit;

    // Level Complete
    const btnContinue = document.getElementById('btn-continue-next');
    if (btnContinue) btnContinue.onclick = continueToNextLevel;

    const btnTryAnother = document.getElementById('btn-try-another-level');
    if (btnTryAnother) btnTryAnother.onclick = () => showScreen('setup');

    const btnBackLvl = document.getElementById('btn-back-level-complete');
    if (btnBackLvl) btnBackLvl.onclick = () => showScreen('dashboard');

    // Result / Review
    const btnNewModule = document.getElementById('btn-new-module');
    if (btnNewModule) btnNewModule.onclick = () => showScreen('dashboard');

    const btnReview = document.getElementById('btn-review-answers');
    if (btnReview) btnReview.onclick = () => renderReview('result');

    const btnBackResult = document.getElementById('btn-back-result');
    if (btnBackResult) btnBackResult.onclick = () => showScreen('dashboard');

    const btnBackReview = document.getElementById('btn-back-review');
    if (btnBackReview) btnBackReview.onclick = () => {
        if (APP_STATE.lastScreen) showScreen(APP_STATE.lastScreen);
        else showScreen('result');
    };

    // Global: Back to Setup
    const btnBackSetup = document.getElementById('btn-back-to-setup');
    if (btnBackSetup) btnBackSetup.onclick = () => {
        clearInterval(APP_STATE.timerInterval);
        showScreen('setup');
    };

    checkSavedSession();
}

// Start the App
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
