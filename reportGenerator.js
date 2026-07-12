// Task 2: A LOCAL module — our own file that we export from and require elsewhere.

// generateReport takes a student's name and an array of numeric scores,
// and returns a formatted multi-line report string.
function generateReport(name, scores) {
  // Guard against an empty or missing array so we don't divide by zero
  if (!Array.isArray(scores) || scores.length === 0) {
    return `Report for ${name}\nNo scores provided.`;
  }

  // Sum the scores, then compute the average
  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = total / scores.length;

  // Pass if the average is 10 or above
  const status = average >= 10 ? 'PASS' : 'FAIL';

  // Build the formatted report
  const report =
    `===== Student Report =====\n` +
    `Name:    ${name}\n` +
    `Scores:  ${scores.join(', ')}\n` +
    `Average: ${average.toFixed(2)}\n` +
    `Status:  ${status}\n` +
    `==========================`;

  return report;
}

// Export the function so other files can require() it.
// module.exports is Node's mechanism for exposing a module's public API.
module.exports = { generateReport };
