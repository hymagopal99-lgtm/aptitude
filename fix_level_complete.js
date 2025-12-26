// Quick fix: Add console logging to showLevelComplete
// Add this at the very end of script.js temporarily

// Override showLevelComplete with debugging version
const originalShowLevelComplete = window.showLevelComplete || function () { };

window.showLevelComplete = function () {
    console.log('=== LEVEL COMPLETE DEBUG ===');
    console.log('Current Level:', APP_STATE.currentLevel);
    console.log('Timer Seconds:', APP_STATE.timerSeconds);
    console.log('Level Start Time:', APP_STATE.levelStartTime);
    console.log('User Answers:', APP_STATE.userAnswers.length);

    // Calculate level stats
    const levelAnswers = APP_STATE.userAnswers.filter(a => a.level === APP_STATE.currentLevel);
    console.log('Level Answers:', levelAnswers.length);

    const correct = levelAnswers.filter(a => a.isCorrect).length;
    const total = levelAnswers.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    console.log(`Score: ${correct}/${total} = ${accuracy}%`);

    // Calculate time for this level only
    const levelTimeSeconds = APP_STATE.timerSeconds - (APP_STATE.levelStartTime || 0);
    const m = Math.floor(levelTimeSeconds / 60).toString().padStart(2, '0');
    const s = (levelTimeSeconds % 60).toString().padStart(2, '0');

    console.log(`Time: ${m}:${s} (${levelTimeSeconds} seconds)`);

    // Get DOM elements
    const completedLevel = document.getElementById('completed-level');
    const levelScore = document.getElementById('level-score');
    const levelAccuracy = document.getElementById('level-accuracy');
    const levelTime = document.getElementById('level-time');
    const correctBar = document.getElementById('correct-bar');
    const incorrectBar = document.getElementById('incorrect-bar');
    const correctCount = document.getElementById('correct-count');
    const incorrectCount = document.getElementById('incorrect-count');

    console.log('DOM Elements:', {
        completedLevel: !!completedLevel,
        levelScore: !!levelScore,
        levelAccuracy: !!levelAccuracy,
        levelTime: !!levelTime,
        correctBar: !!correctBar,
        incorrectBar: !!incorrectBar
    });

    // Update UI
    if (completedLevel) completedLevel.textContent = APP_STATE.currentLevel.charAt(0).toUpperCase() + APP_STATE.currentLevel.slice(1);
    if (levelScore) levelScore.textContent = `${correct}/${total}`;
    if (levelAccuracy) levelAccuracy.textContent = `${accuracy}%`;
    if (levelTime) levelTime.textContent = `${m}:${s}`;

    // Update progress bars
    const correctPercent = total > 0 ? (correct / total) * 100 : 0;
    const incorrectPercent = total > 0 ? ((total - correct) / total) * 100 : 0;

    if (correctBar) correctBar.style.width = `${correctPercent}%`;
    if (incorrectBar) incorrectBar.style.width = `${incorrectPercent}%`;
    if (correctCount) correctCount.textContent = correct;
    if (incorrectCount) incorrectCount.textContent = total - correct;

    console.log('UI Updated');

    // Save user data
    if (typeof saveUserLevelData === 'function') {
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
        console.log('Data saved');
    }

    // Render detailed answer breakdown
    const answersList = document.getElementById('level-answers-list');
    if (answersList) {
        answersList.innerHTML = '';

        levelAnswers.forEach((answer, index) => {
            const answerItem = document.createElement('div');
            answerItem.className = `answer-item ${answer.isCorrect ? 'correct' : 'incorrect'}`;

            answerItem.innerHTML = `
                <div class="answer-item-header">
                    <span class="answer-number">Question ${index + 1}</span>
                    <span class="answer-status ${answer.isCorrect ? 'correct' : 'incorrect'}">
                        ${answer.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                </div>
                <div class="answer-question">${answer.question}</div>
                <div class="answer-details">
                    <div class="answer-your">Your answer: <strong>${answer.selectedOpt}</strong></div>
                    ${!answer.isCorrect ? `<div class="answer-correct-ans">Correct answer: <strong>${answer.correctOpt}</strong></div>` : ''}
                    ${answer.explanation ? `<div style="margin-top: 0.5rem; font-style: italic; color: rgba(255,255,255,0.6);">${answer.explanation}</div>` : ''}
                </div>
            `;

            answersList.appendChild(answerItem);
        });

        console.log('✓ Answer breakdown rendered:', levelAnswers.length, 'answers');
    } else {
        console.error('✗ level-answers-list element not found');
    }

    // Show screen
    console.log('Calling showScreen("level-complete")');
    if (typeof showScreen === 'function') {
        showScreen('level-complete');
        console.log('Screen shown');
    }

    console.log('=== END LEVEL COMPLETE ===');
};

console.log('✓ showLevelComplete override loaded');
