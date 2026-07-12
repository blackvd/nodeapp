// Task 1: Using the built-in 'fs' (File System) module

// 1. Load the built-in fs module (no npm install needed — it ships with Node)
const fs = require('fs');

// 2. Read the file synchronously.
//    'utf8' tells fs to return a String; without it you'd get a raw Buffer.
const content = fs.readFileSync('message.txt', 'utf8');

// 3. Print the content to the console
console.log(content);
