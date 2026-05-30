alert("Welcome to the Batch Banoqbil 5.0 Calculator!");

// 1. The prompt pops up and asks for your math problem
let userEquation = prompt("Enter your math question (e.g., 10 + 10, 5 * 6, 50 - 20, 100 / 4, 10 % 3):");

// ==========================================
// 2. Individual Return Functions for Math Operations
// ==========================================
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
    if (b === 0) return "Error (Div by 0)";
    return a / b;
}

function modulus(a, b) {
    return a % b;
}

// ==========================================
// 3. Calculator Logic (Replaces eval)
// ==========================================
function calculate(equation) {
  // Split the string into numbers and the operator
  // This regular expression splits by spaces or math signs
  let parts = equation.split(/\s*([\+\-\*\/%])\s*/);
  
  if (parts.length < 3) {
      return "Invalid Input";
  }

  let num1 = Number(parts[0]);
  let operator = parts[1];
  let num2 = Number(parts[2]);

  // Apply the correct return function based on the operator found
  switch (operator) {
      case "+":
          return add(num1, num2);
      case "-":
          return subtract(num1, num2);
      case "*":
          return multiply(num1, num2);
      case "/":
          return divide(num1, num2);
      case "%":
          return modulus(num1, num2);
      default:
          return "Unknown Operator";
  }
}

// 4. We call the function and pass the user's input into it
let result = calculate(userEquation);

// 5. This prints the answer directly to your console
console.log("Your Answer is: " + result);

// 6. This will also print it on the web page screen for you
document.write("<h1>Math Result</h1>");
document.write("<p>You typed: " + userEquation + "</p>");
document.write("<h2>Answer: " + result + "</h2>");