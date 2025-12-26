// Diagnostic script to check why Enter Portal isn't working
console.log('=== DIAGNOSTIC CHECK ===');

// Check if DOM is loaded
console.log('Document ready state:', document.readyState);

// Check if button exists
const btnStart = document.getElementById('btn-start-app');
console.log('Enter Portal button:', btnStart);

if (btnStart) {
    console.log('✓ Button found');

    // Check if it has event listeners
    console.log('Button onclick:', btnStart.onclick);

    // Add a test click handler
    btnStart.addEventListener('click', function (e) {
        console.log('Button clicked!', e);
        const input = document.getElementById('username-input');
        console.log('Username input:', input);
        console.log('Username value:', input ? input.value : 'N/A');
    });

    console.log('✓ Test click handler added');
} else {
    console.error('✗ Button NOT found!');
    console.log('Available buttons:', document.querySelectorAll('button'));
}

// Check if APP_STATE exists
if (typeof APP_STATE !== 'undefined') {
    console.log('✓ APP_STATE exists:', APP_STATE);
} else {
    console.error('✗ APP_STATE not defined');
}

// Check if showScreen exists
if (typeof showScreen !== 'undefined') {
    console.log('✓ showScreen function exists');
} else {
    console.error('✗ showScreen function not defined');
}

// Check all screens
const screens = ['welcome-screen', 'dashboard-screen', 'setup-screen', 'test-screen', 'level-complete-screen', 'result-screen', 'review-screen'];
console.log('Screen elements:');
screens.forEach(id => {
    const el = document.getElementById(id);
    console.log(`  ${id}:`, el ? '✓ Found' : '✗ Missing');
});

console.log('=== END DIAGNOSTIC ===');
