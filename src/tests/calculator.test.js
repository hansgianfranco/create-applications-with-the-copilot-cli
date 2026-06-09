/**
 * Calculator Unit Tests
 * 
 * Comprehensive test suite for all calculator operations:
 * - Addition
 * - Subtraction
 * - Multiplication
 * - Division (including edge cases)
 * - Modulo (including edge cases)
 * - Exponentiation (Power)
 * - Square Root (including error handling)
 */

const Calculator = require('../calculator');

describe('Calculator Operations', () => {
  
  describe('Addition', () => {
    test('should add two positive numbers (2 + 3 = 5)', () => {
      expect(Calculator.add(2, 3)).toBe(5);
    });

    test('should add positive and negative numbers', () => {
      expect(Calculator.add(10, -5)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(Calculator.add(-10, -5)).toBe(-15);
    });

    test('should add decimal numbers', () => {
      expect(Calculator.add(2.5, 3.7)).toBeCloseTo(6.2);
    });

    test('should add zero to a number', () => {
      expect(Calculator.add(5, 0)).toBe(5);
    });

    test('should add two zeros', () => {
      expect(Calculator.add(0, 0)).toBe(0);
    });

    test('should add large numbers', () => {
      expect(Calculator.add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers (10 - 4 = 6)', () => {
      expect(Calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract positive from negative', () => {
      expect(Calculator.subtract(-10, 5)).toBe(-15);
    });

    test('should subtract negative from positive', () => {
      expect(Calculator.subtract(10, -5)).toBe(15);
    });

    test('should subtract two negative numbers', () => {
      expect(Calculator.subtract(-10, -5)).toBe(-5);
    });

    test('should subtract decimal numbers', () => {
      expect(Calculator.subtract(10.5, 3.2)).toBeCloseTo(7.3);
    });

    test('should subtract zero from a number', () => {
      expect(Calculator.subtract(5, 0)).toBe(5);
    });

    test('should subtract a number from zero', () => {
      expect(Calculator.subtract(0, 5)).toBe(-5);
    });

    test('should subtract two zeros', () => {
      expect(Calculator.subtract(0, 0)).toBe(0);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers (45 * 2 = 90)', () => {
      expect(Calculator.multiply(45, 2)).toBe(90);
    });

    test('should multiply positive by negative', () => {
      expect(Calculator.multiply(10, -5)).toBe(-50);
    });

    test('should multiply two negative numbers', () => {
      expect(Calculator.multiply(-10, -5)).toBe(50);
    });

    test('should multiply decimal numbers', () => {
      expect(Calculator.multiply(2.5, 4)).toBe(10);
    });

    test('should multiply by zero', () => {
      expect(Calculator.multiply(100, 0)).toBe(0);
    });

    test('should multiply by one', () => {
      expect(Calculator.multiply(42, 1)).toBe(42);
    });

    test('should multiply two ones', () => {
      expect(Calculator.multiply(1, 1)).toBe(1);
    });

    test('should multiply large numbers', () => {
      expect(Calculator.multiply(1000, 1000)).toBe(1000000);
    });

    test('should multiply decimal numbers correctly', () => {
      expect(Calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers (20 / 5 = 4)', () => {
      expect(Calculator.divide(20, 5)).toBe(4);
    });

    test('should divide positive by negative', () => {
      expect(Calculator.divide(10, -5)).toBe(-2);
    });

    test('should divide two negative numbers', () => {
      expect(Calculator.divide(-10, -5)).toBe(2);
    });

    test('should divide decimal numbers', () => {
      expect(Calculator.divide(10.5, 2.5)).toBeCloseTo(4.2);
    });

    test('should divide zero by a number', () => {
      expect(Calculator.divide(0, 5)).toBe(0);
    });

    test('should divide by one', () => {
      expect(Calculator.divide(42, 1)).toBe(42);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => Calculator.divide(10, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing negative number by zero', () => {
      expect(() => Calculator.divide(-10, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing zero by zero', () => {
      expect(() => Calculator.divide(0, 0)).toThrow('Cannot divide by zero');
    });

    test('should handle division resulting in decimal', () => {
      expect(Calculator.divide(10, 3)).toBeCloseTo(3.333, 2);
    });

    test('should divide large numbers', () => {
      expect(Calculator.divide(1000000, 1000)).toBe(1000);
    });
  });

  describe('Module Export', () => {
    test('should export Calculator object with all operations', () => {
      expect(Calculator).toHaveProperty('add');
      expect(Calculator).toHaveProperty('subtract');
      expect(Calculator).toHaveProperty('multiply');
      expect(Calculator).toHaveProperty('divide');
    });

    test('should export functions as callable methods', () => {
      expect(typeof Calculator.add).toBe('function');
      expect(typeof Calculator.subtract).toBe('function');
      expect(typeof Calculator.multiply).toBe('function');
      expect(typeof Calculator.divide).toBe('function');
    });
  });

  describe('Combined Operations (Real-world scenarios)', () => {
    test('should correctly calculate (100 + 50) - 30 = 120', () => {
      const step1 = Calculator.add(100, 50);
      const result = Calculator.subtract(step1, 30);
      expect(result).toBe(120);
    });

    test('should correctly calculate (25 * 4) / 2 = 50', () => {
      const step1 = Calculator.multiply(25, 4);
      const result = Calculator.divide(step1, 2);
      expect(result).toBe(50);
    });

    test('should correctly calculate (100 - 20) * 2 + 10 = 170', () => {
      const step1 = Calculator.subtract(100, 20);
      const step2 = Calculator.multiply(step1, 2);
      const result = Calculator.add(step2, 10);
      expect(result).toBe(170);
    });
  });

  describe('Modulo', () => {
    test('should calculate modulo of two positive numbers (5 % 2 = 1)', () => {
      expect(Calculator.modulo(5, 2)).toBe(1);
    });

    test('should calculate modulo with larger dividend', () => {
      expect(Calculator.modulo(17, 5)).toBe(2);
    });

    test('should calculate modulo with equal numbers', () => {
      expect(Calculator.modulo(10, 10)).toBe(0);
    });

    test('should calculate modulo with negative dividend', () => {
      expect(Calculator.modulo(-10, 3)).toBe(-1);
    });

    test('should calculate modulo with negative divisor', () => {
      expect(Calculator.modulo(10, -3)).toBe(1);
    });

    test('should calculate modulo with two negative numbers', () => {
      expect(Calculator.modulo(-10, -3)).toBe(-1);
    });

    test('should calculate modulo of zero', () => {
      expect(Calculator.modulo(0, 5)).toBe(0);
    });

    test('should throw error when dividing by zero with modulo', () => {
      expect(() => Calculator.modulo(10, 0)).toThrow('Cannot perform modulo with zero');
    });

    test('should throw error when negative number modulo by zero', () => {
      expect(() => Calculator.modulo(-10, 0)).toThrow('Cannot perform modulo with zero');
    });
  });

  describe('Exponentiation (Power)', () => {
    test('should calculate power of two positive numbers (2 ^ 3 = 8)', () => {
      expect(Calculator.power(2, 3)).toBe(8);
    });

    test('should calculate 2 ^ 8 = 256', () => {
      expect(Calculator.power(2, 8)).toBe(256);
    });

    test('should calculate power with base zero', () => {
      expect(Calculator.power(0, 5)).toBe(0);
    });

    test('should calculate power with exponent zero', () => {
      expect(Calculator.power(10, 0)).toBe(1);
    });

    test('should calculate power with exponent one', () => {
      expect(Calculator.power(42, 1)).toBe(42);
    });

    test('should calculate power with negative exponent', () => {
      expect(Calculator.power(2, -2)).toBe(0.25);
    });

    test('should calculate power with negative base and positive exponent', () => {
      expect(Calculator.power(-2, 3)).toBe(-8);
    });

    test('should calculate power with negative base and even exponent', () => {
      expect(Calculator.power(-2, 2)).toBe(4);
    });

    test('should calculate power with decimal base', () => {
      expect(Calculator.power(2.5, 2)).toBe(6.25);
    });

    test('should calculate power with decimal exponent (square root alternative)', () => {
      expect(Calculator.power(16, 0.5)).toBe(4);
    });

    test('should calculate large power', () => {
      expect(Calculator.power(10, 3)).toBe(1000);
    });
  });

  describe('Square Root', () => {
    test('should calculate square root of perfect square (√16 = 4)', () => {
      expect(Calculator.squareRoot(16)).toBe(4);
    });

    test('should calculate square root of one', () => {
      expect(Calculator.squareRoot(1)).toBe(1);
    });

    test('should calculate square root of zero', () => {
      expect(Calculator.squareRoot(0)).toBe(0);
    });

    test('should calculate square root of two (√2 ≈ 1.414)', () => {
      expect(Calculator.squareRoot(2)).toBeCloseTo(1.414, 2);
    });

    test('should calculate square root of decimal number', () => {
      expect(Calculator.squareRoot(2.25)).toBe(1.5);
    });

    test('should calculate square root of large number', () => {
      expect(Calculator.squareRoot(10000)).toBe(100);
    });

    test('should throw error when calculating square root of negative number', () => {
      expect(() => Calculator.squareRoot(-4)).toThrow('Cannot calculate square root of negative number');
    });

    test('should throw error when calculating square root of very negative number', () => {
      expect(() => Calculator.squareRoot(-100)).toThrow('Cannot calculate square root of negative number');
    });

    test('should handle square root of very small positive number', () => {
      expect(Calculator.squareRoot(0.01)).toBe(0.1);
    });
  });

  describe('Module Export Extended', () => {
    test('should export Calculator object with all operations including new ones', () => {
      expect(Calculator).toHaveProperty('add');
      expect(Calculator).toHaveProperty('subtract');
      expect(Calculator).toHaveProperty('multiply');
      expect(Calculator).toHaveProperty('divide');
      expect(Calculator).toHaveProperty('modulo');
      expect(Calculator).toHaveProperty('power');
      expect(Calculator).toHaveProperty('squareRoot');
    });

    test('should export all new functions as callable methods', () => {
      expect(typeof Calculator.modulo).toBe('function');
      expect(typeof Calculator.power).toBe('function');
      expect(typeof Calculator.squareRoot).toBe('function');
    });
  });

  describe('Advanced Combined Operations', () => {
    test('should correctly calculate 2^3 + 10 % 3 = 9', () => {
      const step1 = Calculator.power(2, 3);
      const step2 = Calculator.modulo(10, 3);
      const result = Calculator.add(step1, step2);
      expect(result).toBe(9);
    });

    test('should correctly calculate √25 * 2^2 = 20', () => {
      const step1 = Calculator.squareRoot(25);
      const step2 = Calculator.power(2, 2);
      const result = Calculator.multiply(step1, step2);
      expect(result).toBe(20);
    });

    test('should correctly calculate (17 % 5)^2 = 4', () => {
      const step1 = Calculator.modulo(17, 5);
      const result = Calculator.power(step1, 2);
      expect(result).toBe(4);
    });

    test('should correctly calculate √(2^8) = 16', () => {
      const step1 = Calculator.power(2, 8);
      const result = Calculator.squareRoot(step1);
      expect(result).toBe(16);
    });
  });
});
