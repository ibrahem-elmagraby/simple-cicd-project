const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Test 1: Check website title
if (html.includes('<h1>Welcome to Our CI/CD Project</h1>')) {
    console.log('TEST 1 PASSED');
} else {
    console.error('TEST 1 FAILED');
    process.exit(1);
}

// Test 2: Check version number
if (/Version\s+\d+(\.\d+)*/.test(html)) {
    console.log('TEST 2 PASSED');
} else {
    console.error('TEST 2 FAILED');
    process.exit(1);
}

console.log('All tests passed successfully!');
