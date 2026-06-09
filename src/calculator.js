#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition (+): Adds two or more numbers
 * - Subtraction (-): Subtracts one number from another
 * - Multiplication (*): Multiplies two or more numbers
 * - Division (/): Divides one number by another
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
  }
};

/**
 * Parse command-line arguments and perform calculation
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.error('Usage: calculator.js <number1> <operator> <number2>');
    console.error('Operators: + (add), - (subtract), * (multiply), / (divide)');
    process.exit(1);
  }

  const num1 = parseFloat(args[0]);
  const operator = args[1];
  const num2 = parseFloat(args[2]);

  if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: Invalid numbers provided');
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
      default:
        console.error(`Error: Unknown operator '${operator}'`);
        console.error('Supported operators: +, -, *, /');
        process.exit(1);
    }

    console.log(`${num1} ${operator} ${num2} = ${result}`);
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
