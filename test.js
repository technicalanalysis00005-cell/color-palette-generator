#!/usr/bin/env node

// Simple test suite for color-palette-generator

const { execSync } = require('child_process');

const testCases = [
  {
    name: 'Monochromatic scheme',
    command: 'node bin/color-palette.js --base "#3498db" --scheme monochromatic --count 5 --no-preview --format hex',
    shouldPass: true
  },
  {
    name: 'Complementary scheme',
    command: 'node bin/color-palette.js --base "#e74c3c" --scheme complementary --no-preview --format hex',
    shouldPass: true
  },
  {
    name: 'Triadic scheme',
    command: 'node bin/color-palette.js --base "#2ecc71" --scheme triadic --no-preview --format hex',
    shouldPass: true
  },
  {
    name: 'Analogous scheme',
    command: 'node bin/color-palette.js --base "#9b59b6" --scheme analogous --count 4 --no-preview --format hex',
    shouldPass: true
  },
  {
    name: 'Random color generation',
    command: 'node bin/color-palette.js --random --scheme tetradic --no-preview --format hex',
    shouldPass: true
  },
  {
    name: 'CSS format output',
    command: 'node bin/color-palette.js --base "#f39c12" --scheme monochromatic --count 3 --no-preview --format css',
    shouldPass: true
  },
  {
    name: 'JSON format output',
    command: 'node bin/color-palette.js --base "#1abc9c" --scheme triadic --no-preview --format json',
    shouldPass: true
  }
];

let passed = 0;
let failed = 0;

console.log('Running tests...\n');

testCases.forEach((test, index) => {
  try {
    const result = execSync(test.command, {
      encoding: 'utf8',
      stdio: 'pipe'
    });
    
    if (test.shouldPass && result.length > 0) {
      console.log(`✓ Test ${index + 1}: ${test.name}`);
      passed++;
    } else {
      console.log(`✗ Test ${index + 1}: ${test.name} (no output)`);
      failed++;
    }
  } catch (error) {
    console.log(`✗ Test ${index + 1}: ${test.name}`);
    console.log(`  Error: ${error.message}`);
    failed++;
  }
});

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
