function showLevelComplete() {
    console.log('=== SHOWING LEVEL COMPLETE ===');
    console.log('Current Level:', APP_STATE.currentLevel);
    console.log('Timer Seconds:', APP_STATE.timerSeconds);
    console.log('Level Start Time:', APP_STATE.levelStartTime);
    console.log('All Answers:', APP_STATE.userAnswers.length);

    // Calculate level stats
    const levelAnswers = APP_STATE.userAnswers.filter(a => a.level === APP_STATE.currentLevel);
    console.log('Level Answers:', levelAnswers.length);

    const correct = levelAnswers.filter(a => a.isCorrect).length;
    const total = levelAnswers.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    console.log(`Correct: ${correct}, Total: ${total}, Accuracy: ${accuracy}%`);

    // Calculate time for this level only
    const levelTimeSeconds = APP_STATE.timerSeconds - APP_STATE.levelStartTime;
    const m = Math.floor(levelTimeSeconds / 60).toString().padStart(2, '0');
    const s = (levelTimeSeconds % 60).toString().padStart(2, '0');

    console.log(`Level Time: ${m}:${s} (${levelTimeSeconds} seconds)`);

    // Update UI - with null checks
    console.log('Updating UI elements...');
    if (DOM.completedLevel) {
        DOM.completedLevel.textContent = APP_STATE.currentLevel.charAt(0).toUpperCase() + APP_STATE.currentLevel.slice(1);
        console.log('✓ Updated level name');
    } else {
        console.error('✗ completedLevel element not found');
    }

    if (DOM.levelScore) {
        DOM.levelScore.textContent = `${correct}/${total}`;
        console.log('✓ Updated score');
    } else {
        console.error('✗ levelScore element not found');
    }

    if (DOM.levelAccuracy) {
        DOM.levelAccuracy.textContent = `${accuracy}%`;
        console.log('✓ Updated accuracy');
    } else {
        console.error('✗ levelAccuracy element not found');
    }

    if (DOM.levelTime) {
        DOM.levelTime.textContent = `${m}:${s}`;
        console.log('✓ Updated time');
    } else {
        console.error('✗ levelTime element not found');
    }

    // Update progress bars
    const correctPercent = total > 0 ? (correct / total) * 100 : 0;
    const incorrectPercent = total > 0 ? ((total - correct) / total) * 100 : 0;

    if (DOM.correctBar) {
        DOM.correctBar.style.width = `${correctPercent}%`;
        console.log('✓ Updated correct bar:', correctPercent + '%');
    } else {
        console.error('✗ correctBar element not found');
    }

    if (DOM.incorrectBar) {
        DOM.incorrectBar.style.width = `${incorrectPercent}%`;
        console.log('✓ Updated incorrect bar:', incorrectPercent + '%');
    } else {
        console.error('✗ incorrectBar element not found');
    }

    if (DOM.correctCount) {
        DOM.correctCount.textContent = correct;
        console.log('✓ Updated correct count');
    } else {
        console.error('✗ correctCount element not found');
    }

    if (DOM.incorrectCount) {
        DOM.incorrectCount.textContent = total - correct;
        console.log('✓ Updated incorrect count');
    } else {
        console.error('✗ incorrectCount element not found');
    }

    // Save user data
    console.log('Saving user data...');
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
    console.log('✓ User data saved');

    // Show screen
    console.log('Calling showScreen("level-complete")...');
    showScreen('level-complete');
    console.log('✓ Screen should now be visible');
    console.log('=== END LEVEL COMPLETE ===');
}
