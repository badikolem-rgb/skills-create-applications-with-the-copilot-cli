#!/usr/bin/env node

// Node.js CLI Calculator
// Supported operations:
//  - addition: + or add
//  - subtraction: - or sub
//  - multiplication: × or x or * or mul
//  - division: ÷ or / or div

'use strict';

function toNumber(value) {
  const n = Number(value);
  if (Number.isNaN(n)) throw new Error(`Invalid number: ${value}`);
  return n;
}

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error('Division by zero');
  return a / b;
}

function normalizeOp(op) {
  if (!op) return null;
  const o = String(op).trim().toLowerCase();
  if (['+', 'add', 'plus'].includes(o)) return 'add';
  if (['-', 'sub', 'subtract', 'minus'].includes(o)) return 'sub';
  if (['*', 'x', '×', 'mul', 'multiply'].includes(o)) return 'mul';
  if(['/', '÷', 'div', 'divide'].includes(o)) return 'div';
  return null;
}

function calculate(op, aRaw, bRaw) {
  const opNorm = normalizeOp(op);
  if (!opNorm) throw new Error(`Unsupported operation: ${op}`);
  const a = toNumber(aRaw);
  const b = toNumber(bRaw);
  switch (opNorm) {
    case 'add': return add(a, b);
    case 'sub': return subtract(a, b);
    case 'mul': return multiply(a, b);
    case 'div': return divide(a, b);
    default: throw new Error(`Unsupported normalized operation: ${opNorm}`);
  }
}

// CLI entry
if (require.main === module) {
  const argv = process.argv.slice(2);
  // Usage:
  //  node src/calculator.js add 2 3
  //  node src/calculator.js + 2 3
  //  node src/calculator.js "2 + 3"   (simple expression support)

  if (argv.length === 0 || argv.includes('-h') || argv.includes('--help')) {
    console.log('Usage: calculator.js <operation> <a> <b>');
    console.log('Operations: +, add, -, sub, ×, x, *, mul, /, ÷, div');
    console.log('Examples:');
    console.log('  calculator.js add 2 3');
    console.log('  calculator.js × 6 7');
    console.log('  calculator.js "2 + 3"');
    process.exit(0);
  }

  try {
    // If single argument like "2 + 3", attempt to parse
    if (argv.length === 1) {
      const expr = argv[0].replace(/×/g, '*').replace(/÷/g, '/');
      // very simple expression parse: number op number
      const m = expr.match(/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*([+\-*/x×÷])\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*$/i);
      if (!m) throw new Error('Expression not understood. Use: "2 + 3" or separate args');
      const a = m[1];
      const opSym = m[2];
      const b = m[3];
      const result = calculate(opSym, a, b);
      console.log(result);
      process.exit(0);
    }

    if (argv.length >= 3) {
      const [op, a, b] = argv;
      const result = calculate(op, a, b);
      console.log(result);
      process.exit(0);
    }

    throw new Error('Invalid arguments. See --help');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(2);
  }
}

module.exports = { add, subtract, multiply, divide, calculate };
