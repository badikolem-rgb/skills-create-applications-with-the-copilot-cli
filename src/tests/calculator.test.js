const { add, subtract, multiply, divide, mod, pow, sqrt, calculate } = require('../calculator');

describe('Calculator functions', () => {
  describe('addition', () => {
    test('adds positive integers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    test('adds floats', () => {
      expect(add(1.5, 2.25)).toBeCloseTo(3.75);
    });
  });

  describe('subtraction', () => {
    test('subtracts positive integers', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('subtracts result negative', () => {
      expect(subtract(4, 10)).toBe(-6);
    });
  });

  describe('multiplication', () => {
    test('multiplies integers', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('multiplies by zero', () => {
      expect(multiply(5, 0)).toBe(0);
    });
  });

  describe('division', () => {
    test('divides integers', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('division by zero throws', () => {
      expect(() => divide(5, 0)).toThrow(/Division by zero/);
    });

    test('divides floats', () => {
      expect(divide(7.5, 2.5)).toBeCloseTo(3);
    });
  });

  describe('calculate (normalized ops and symbols)', () => {
    test('calculate with symbol +', () => {
      expect(calculate('+', '2', '3')).toBe(5);
    });

    test('calculate with word add', () => {
      expect(calculate('add', '2', '3')).toBe(5);
    });

    test('calculate with *', () => {
      expect(calculate('*', '45', '2')).toBe(90);
    });

    test('calculate with /', () => {
      expect(calculate('/', '20', '5')).toBe(4);
    });

    test('calculate division by zero throws', () => {
      expect(() => calculate('/', '10', '0')).toThrow(/Division by zero/);
    });
  });
});

// Extended operations tests
describe('extended operations', () => {
  describe('modulo', () => {
    test('5 % 2 === 1', () => {
      expect(mod(5,2)).toBe(1);
    });

    test('modulo by zero throws', () => {
      expect(() => mod(5,0)).toThrow(/Modulo by zero/);
    });
  });

  describe('power / exponentiation', () => {
    test('2 ^ 3 === 8', () => {
      expect(pow(2,3)).toBe(8);
    });

    test('fractional exponent', () => {
      expect(pow(9, 0.5)).toBeCloseTo(3);
    });
  });

  describe('square root', () => {
    test('sqrt 16 === 4', () => {
      expect(sqrt(16)).toBe(4);
    });

    test('sqrt negative throws', () => {
      expect(() => sqrt(-9)).toThrow(/Square root of negative number/);
    });
  });

  describe('calculate integrations for extended ops', () => {
    test('calculate mod with % symbol', () => {
      expect(calculate('%','5','2')).toBe(1);
    });

    test('calculate pow with ^', () => {
      expect(calculate('^','2','3')).toBe(8);
    });

    test('calculate sqrt unary', () => {
      expect(calculate('sqrt','16')).toBe(4);
    });

    test('calculate sqrt symbol √ via expression parsing', () => {
      // CLI-level parsing already translates √ to 'sqrt ' before calculate; test calculate directly
      expect(() => calculate('sqrt','-1')).toThrow(/Square root of negative number/);
    });
  });
});
