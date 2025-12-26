// Test the level complete screen
console.log('Testing Level Complete Screen...');

// Check if DOM elements exist
console.log('Level Complete Screen Element:', document.getElementById('level-complete-screen'));
console.log('Completed Level Element:', document.getElementById('completed-level'));
console.log('Level Score Element:', document.getElementById('level-score'));
console.log('Level Accuracy Element:', document.getElementById('level-accuracy'));
console.log('Level Time Element:', document.getElementById('level-time'));

// Test showing the screen
setTimeout(() => {
    const screen = document.getElementById('level-complete-screen');
    if (screen) {
        screen.classList.add('active');
        console.log('Level complete screen should now be visible');

        // Set some test data
        document.getElementById('completed-level').textContent = 'Easy';
        document.getElementById('level-score').textContent = '20/25';
        document.getElementById('level-accuracy').textContent = '80%';
        document.getElementById('level-time').textContent = '05:30';
        document.getElementById('correct-count').textContent = '20';
        document.getElementById('incorrect-count').textContent = '5';
        document.getElementById('correct-bar').style.width = '80%';
        document.getElementById('incorrect-bar').style.width = '20%';

        console.log('Test data populated');
    } else {
        console.error('Level complete screen not found!');
    }
}, 2000);
