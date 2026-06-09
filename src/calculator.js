#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition (+): Adds two or more numbers
 * - Subtraction (-): Subtracts one number from another
 * - Multiplication (*): Multiplies two or more numbers
 * - Division (/): Divides one number by another
 * - Modulo (%): Returns the remainder of division
 * - Exponentiation (^): Raises a number to a power
 * - Square Root (√): Calculates the square root of a number
 */

const Calculator = {
  /**
   * Addition operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of a and b
   */
  add: (a, b) => a + b,

  /**
   * Subtraction operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of a and b
   */
  subtract: (a, b) => a - b,

  /**
   * Multiplication operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of a and b
   */
  multiply: (a, b) => a * b,

  /**
   * Division operation
   * @param {number} a - First number (dividend)
   * @param {number} b - Second number (divisor)
   * @returns {number} Quotient of a and b
   * @throws {Error} If divisor is zero
   */
  divide: (a, b) => {
    if (b === 0) {
      throw new Error('Cannot divide by zero');
    }
    return a / b;
  },

  /**
   * Modulo operation
   * @param {number} a - First number (dividend)
   * @param {number} b - Second number (divisor)
   * @returns {number} Remainder of a divided by b
   * @throws {Error} If divisor is zero
   */
  modulo: (a, b) => {
    if (b === 0) {
      throw new Error('Cannot perform modulo with zero');
    }
    return a % b;
  },

  /**
   * Exponentiation operation
   * @param {number} base - Base number
   * @param {number} exponent - Exponent power
   * @returns {number} Base raised to the exponent
   */
  power: (base, exponent) => Math.pow(base, exponent),

  /**
   * Square root operation
   * @param {number} n - Number to calculate square root of
   * @returns {number} Square root of n
   * @throws {Error} If n is negative
   */
  squareRoot: (n) => {
    if (n < 0) {
      throw new Error('Cannot calculate square root of negative number');
    }
    return Math.sqrt(n);
  }
};

/**
 * Parse command-line arguments and perform calculation
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.error('Usage: calculator.js <number1> <operator> [number2]');
    console.error('Binary operators: + (add), - (subtract), * (multiply), / (divide), % (modulo), ^ (power)');
    console.error('Unary operators: sqrt (square root)');
    process.exit(1);
  }

  const num1 = parseFloat(args[0]);
  const operator = args[1];
  const num2 = args.length > 2 ? parseFloat(args[2]) : null;

  if (isNaN(num1)) {
    console.error('Error: Invalid first number provided');
    process.exit(1);
  }

  if (num2 !== null && isNaN(num2)) {
    console.error('Error: Invalid second number provided');
    process.exit(1);
  }

  try {
    let result;

    switch (operator) {
      case '+':
      case 'add':
        result = Calculator.add(num1, num2);
        break;
      case '-':
      case 'subtract':
        result = Calculator.subtract(num1, num2);
        break;
      case '*':
      case 'multiply':
        result = Calculator.multiply(num1, num2);
        break;
      case '/':
      case 'divide':
        result = Calculator.divide(num1, num2);
        break;
      case '%':
      case 'modulo':
        result = Calculator.modulo(num1, num2);
        break;
      case '^':
      case 'power':
        result = Calculator.power(num1, num2);
        break;
      case 'sqrt':
      case '√':
        result = Calculator.squareRoot(num1);
        break;
      default:
        console.error(`Error: Unknown operator '${operator}'`);
        console.error('Supported operators: +, -, *, /, %, ^, sqrt');
        process.exit(1);
    }

    console.log(`${num1} ${operator} ${num2 !== null ? num2 : ''} = ${result}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Export for use as module
module.exports = Calculator;

// Run CLI if executed directly
if (require.main === module) {
  main();
}
