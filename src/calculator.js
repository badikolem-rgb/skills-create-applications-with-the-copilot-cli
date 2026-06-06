#!/usr/bin/env node

// Node.js CLI Calculator
// Supported operations:
//  - addition: + or add
//  - subtraction: - or sub
//  - multiplication: × or x or * or mul
//  - division: ÷ or / or div
//  - modulo: % or mod
//  - exponentiation: ^ or pow
//  - square root: sqrt or √ (unary)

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

function mod(a, b) {
  if (b === 0) throw new Error('Modulo by zero');
  return a % b;
}

function pow(a, b) {
  return Math.pow(a, b);
}

function sqrt(a) {
  if (a < 0) throw new Error('Square root of negative number');
  return Math.sqrt(a);
}

function normalizeOp(op) {
  if (!op) return null;
  const o = String(op).trim().toLowerCase();
  if (['+', 'add', 'plus'].includes(o)) return 'add';
  if (['-', 'sub', 'subtract', 'minus'].includes(o)) return 'sub';
  if (['*', 'x', '×', 'mul', 'multiply'].includes(o)) return 'mul';
  if (['/', '÷', 'div', 'divide'].includes(o)) return 'div';
  if (['%', 'mod', 'modulo', 'remainder'].includes(o)) return 'mod';
  if (['^', 'pow', 'power', 'exponent', 'exp'].includes(o)) return 'pow';
  if (['sqrt', '√', 'root'].includes(o)) return 'sqrt';
  return null;
}

function calculate(op, aRaw, bRaw) {
  const opNorm = normalizeOp(op);
  if (!opNorm) throw new Error(`Unsupported operation: ${op}`);

  if (opNorm === 'sqrt') {
    // unary
    const a = toNumber(aRaw);
    return sqrt(a);
  }

  const a = toNumber(aRaw);
  const b = toNumber(bRaw);
  switch (opNorm) {
    case 'add': return add(a, b);
    case 'sub': return subtract(a, b);
    case 'mul': return multiply(a, b);
    case 'div': return divide(a, b);
    case 'mod': return mod(a, b);
    case 'pow': return pow(a, b);
    default: throw new Error(`Unsupported normalized operation: ${opNorm}`);
  }
}

// CLI entry
if (require.main === module) {
  const argv = process.argv.slice(2);
  // Usage examples:
  //  node src/calculator.js add 2 3
  //  node src/calculator.js + 2 3
  //  node src/calculator.js "2 + 3"
  //  node src/calculator.js sqrt 9
  //  node src/calculator.js "√16"

  if (argv.length === 0 || argv.includes('-h') || argv.includes('--help')) {
    console.log('Usage: calculator.js <operation> <a> <b?>');
    console.log('Operations: +, add, -, sub, ×, x, *, mul, /, ÷, div, %, mod, ^, pow, sqrt');
    console.log('Examples:');
    console.log('  calculator.js add 2 3');
    console.log('  calculator.js × 6 7');
    console.log('  calculator.js "2 + 3"');
    console.log('  calculator.js sqrt 9');
    process.exit(0);
  }

  try {
    // If single argument like "2 + 3" or "√16", attempt to parse
    if (argv.length === 1) {
      let expr = argv[0];
      expr = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/√/g, 'sqrt ');
      // simple binary expression: number op number
      const m = expr.match(/^\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*([+\-*/x×÷%^])\s*([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*$/i);
      if (m) {
        const a = m[1];
        const opSym = m[2];
        const b = m[3];
        const result = calculate(opSym, a, b);
        console.log(result);
        process.exit(0);
      }

      // unary sqrt like "sqrt 16" (or after replacement, "sqrt 16")
      const m2 = expr.match(/^\s*(sqrt)\s+([+-]?\d*\.?\d+(?:e[+-]?\d+)?)\s*$/i);
      if (m2) {
        const opSym = m2[1];
        const a = m2[2];
        const result = calculate(opSym, a);
        console.log(result);
        process.exit(0);
      }

      throw new Error('Expression not understood. Use: "2 + 3", "sqrt 9", or separate args');
    }

    // If two args: unary op (e.g., sqrt 9)
    if (argv.length === 2) {
      const [op, a] = argv;
      const result = calculate(op, a);
      console.log(result);
      process.exit(0);
    }

    // three or more args: binary op with op, a, b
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

module.exports = { add, subtract, multiply, divide, mod, pow, sqrt, calculate };
