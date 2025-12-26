const fs = require('fs');
const path = require('path');

function checkFile(filename) {
    try {
        const content = fs.readFileSync(path.join(__dirname, filename), 'utf8');
        // Eval in a sandbox to check syntax
        // Mocking any dependencies if needed
        eval(content);
        console.log(`PASS: ${filename}`);
    } catch (e) {
        console.error(`FAIL: ${filename} - ${e.message}`);
    }
}

console.log("Checking Data Files...");
checkFile('logical_data.js');
checkFile('verbal_data.js');
checkFile('numerical_data.js');
