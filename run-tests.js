#!/usr/bin/env node

/**
 * Node.js Test Runner for Hindi Learning App
 * Run with: node run-tests.js
 */

// Mock browser globals for Node.js environment
global.localStorage = {
    data: {},
    getItem(key) { return this.data[key] || null; },
    setItem(key, value) { this.data[key] = value; },
    removeItem(key) { delete this.data[key]; },
    clear() { this.data = {}; }
};

global.document = {
    getElementById: () => null,
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener: () => {},
    createElement: () => ({ appendChild: () => {}, addEventListener: () => {} })
};

global.window = {
    speechSynthesis: null,
    onload: null
};

// Load the app modules
const fs = require('fs');
const path = require('path');

function loadScript(filename) {
    const filepath = path.join(__dirname, 'js', filename);
    const code = fs.readFileSync(filepath, 'utf8');
    eval(code);
}

// Load scripts in order (they use global scope)
try {
    loadScript('lessons.js');
    loadScript('sentences.js');
    loadScript('progress.js');
    loadScript('tests.js');

    console.log('\n🧪 Running Hindi Learning App Tests (Node.js)\n');

    const passed = runAllTests();

    process.exit(passed ? 0 : 1);
} catch (error) {
    console.error('❌ Test execution failed:', error.message);
    console.error(error.stack);
    process.exit(1);
}
