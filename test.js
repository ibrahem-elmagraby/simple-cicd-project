const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

if (html.includes('<h1>Welcome to Our CI/CD Project</h1>')) {
    console.log('TEST PASSED: Website title exists');
} else {
    console.error('TEST FAILED: Website title is missing');
    process.exit(1);
}

if (html.includes('Version 1.0')) {
    console.log('TEST PASSED: Version exists');
} else {
    console.error('TEST FAILED: Version is missing');
    process.exit(1);
}

console.log('All tests passed successfully!');
