// Task 2: main.js — imports and uses our local module.

// The './' prefix tells Node this is a LOCAL file (not a built-in or npm module).
// The '.js' extension is optional.
const { generateReport } = require('./reportGenerator');

// Example 1: a passing student (average = 15)
const report1 = generateReport('Awa', [12, 18, 15]);
console.log(report1);

console.log(''); // blank line between reports

// Example 2: a failing student (average = 7)
const report2 = generateReport('Koffi', [8, 6, 7]);
console.log(report2);
