// OPERATORS
const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => x / y;

function operate(operator, num1, num2) {
  switch (operator) {
    case add:
      return add(num1, num2);
    case subtract:
      return subtract(num1, num2);
    case multiply:
      return multiply(num1, num2);
    case divide:
      return divide(num1, num2);
    default:
      alert("No proper operator supplied.");
  }
}

// BUTTONS
const plusButton = document.querySelector(".plus-button");
const minusButton = document.querySelector(".minus-button");
const multiplyButton = document.querySelector(".multiply-button");
const divideButton = document.querySelector(".divide-button");
const equalButton = document.querySelector(".equal-button");
const numberButtons = document.getElementsByClassName("number-button");

// DISPLAY
let calculatorDisplay = document.querySelector(".display");
let firstNumber = 0;
let secondNumber = 0;
let currentNumberString = "0";

// HELPER FUNCTIONS
function pruneLeadingZeros(str) {
  /**
       Return a string pruned of all leading '0's.
       If the string already contains all '0s', return it.
    */
  const prunedStr = str.replace(/^0+/, "");
  return prunedStr === "" ? "0" : prunedStr;
}

// BUTTON EVENTS

// Number buttons
Array.from(numberButtons).forEach((button) => {
  button.addEventListener("click", () => {
    currentNumberString += button.textContent;

    // Prune leading zeroes from the number string and display it
    currentNumberString = pruneLeadingZeros(currentNumberString);
    calculatorDisplay.textContent = currentNumberString;

    // Make sure the display scrolls all the way to the right if overflowing
    calculatorDisplay.scrollLeft =
      calculatorDisplay.scrollWidth - calculatorDisplay.clientWidth;
  });
});
