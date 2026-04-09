// This script helps to run everyone's test files in a specific order.
const { execSync } = require('child_process');

// Test files to run
const testFiles = [
  'tests/getAll.test.js',  
  'tests/mayada.test.js'
  // 'tests/monther.test.js'
];

for (const testFile of testFiles) {
  try {
    console.log(`Running ${testFile} ...`);
    execSync(`npx jest ${testFile} --runInBand`, { stdio: 'inherit' });
  } catch (error) {
    console.log(`Error while running ${testFile}`);
  }
}