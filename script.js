// UI ELEMENTS
const calculatorDisplay = document.querySelector(".calculator-display");
const operatorButtons = document.getElementsByClassName("operator-button");
const plusButton = document.getElementById("plus-button");
const minusButton = document.getElementById("minus-button");
const multiplyButton = document.getElementById("multiply-button");
const divideButton = document.getElementById("divide-button");
const equalButton = document.getElementById("equal-button");
const numberButtons = document.getElementsByClassName("number-button");
const decimalPointButton = document.getElementById("decimal-point-button");
const clearButton = document.getElementById("clear-button");
const deleteButton = document.getElementById("delete-button");

// MAIN VARS
const maxDecimalPlaces = 5;
let firstNumber;
let secondNumber;
let displayNumberString;
let currentOperator;
let enteringNewNumber;
let operatorClicked;

// OPERATORS
function add(x, y) {
  return x + y;
}

function subtract(x, y) {
  return x - y;
}
function multiply(x, y) {
  return x * y;
}

function divide(x, y) {
  return x / y;
}

function operate(operator, num1, num2) {
  switch (operator) {
    case add:
      return add(num1, num2);
    case subtract:
      return subtract(num1, num2);
    case multiply:
      return multiply(num1, num2);
    case divide:
      return num2 === 0 ? "undefined" : divide(num1, num2);
    case "equal":
      break;
    default:
      alert("No proper operator supplied.");
  }
}

// HELPER FUNCTIONS
function pruneLeadingZeros(str) {
  // If the string is all zeros (e.g. "0000")
  if (/^0+$/.test(str)) {
    return "0";
  }

  // If it starts with one or more zeros followed by a dot (e.g. "000.123")
  if (/^0+\./.test(str)) {
    return str.replace(/^0+/, "0"); // leave a single '0' before the dot
  }

  // Otherwise, remove all leading zeros
  return str.replace(/^0+/, "");
}

function setCalculatorDisplay(str) {
  calculatorDisplay.textContent = str;
}

function resetCalculator() {
  initializeCalculator();
  setCalculatorDisplay(displayNumberString);
}

function initializeCalculator() {
  firstNumber = 0;
  secondNumber = 0;
  displayNumberString = "0";
  currentOperator = add;
  enteringNewNumber = false;
  operatorClicked = false;
}

function countDecimalPlaces(number) {
  let numString = number.toString();
  let decimalIndex = numString.indexOf(".");

  if (decimalIndex === -1) {
    return 0;
  }

  return numString.length - decimalIndex - 1;
}

function deleteLastDigit() {
  // This is extremely messy....
  if (displayNumberString.length === 1) {
    secondNumber = 0;
    displayNumberString = secondNumber;
    setCalculatorDisplay(displayNumberString);
  } else {
    displayNumberString = displayNumberString.toString().slice(0, -1);
    secondNumber = Number(displayNumberString);
    if (operatorClicked) {
      operatorClicked = false;
      enteringNewNumber = false;
      firstNumber = 0;
      currentOperator = add;
    }
    setCalculatorDisplay(secondNumber);
  }
}

// BUTTON EVENTS
// ===================
// Number buttons
Array.from(numberButtons).forEach((button) => {
  button.addEventListener("click", () => {
    if (currentOperator == "equal" || displayNumberString == "undefined") {
      initializeCalculator();
    }

    operatorClicked = false;
    if (enteringNewNumber) {
      displayNumberString = "";
      setCalculatorDisplay(displayNumberString);
      enteringNewNumber = false;
    }

    if (button != decimalPointButton || !displayNumberString.includes(".")) {
      displayNumberString += button.textContent.trim();
      displayNumberString = pruneLeadingZeros(displayNumberString);
      setCalculatorDisplay(displayNumberString);
      secondNumber = Number(displayNumberString);
    }

    // Make sure the display scrolls all the way to the right if overflowing
    calculatorDisplay.scrollLeft =
      calculatorDisplay.scrollWidth - calculatorDisplay.clientWidth;
  });
});

// Operator buttons
Array.from(operatorButtons).forEach((button) => {
  button.addEventListener("click", () => {
    if (!operatorClicked) {
      // Any number button entered after this this will be the beginning of a new number
      enteringNewNumber = true;
      setCalculatorDisplay("");

      firstNumber = operate(currentOperator, firstNumber, secondNumber);

      if (firstNumber === "undefined") {
        setCalculatorDisplay(firstNumber);
        initializeCalculator();
      } else if (countDecimalPlaces(firstNumber) > maxDecimalPlaces) {
        // Round answers with long decimals
        setCalculatorDisplay(firstNumber.toFixed(maxDecimalPlaces));
      } else {
        setCalculatorDisplay(firstNumber);
      }

      operatorClicked = true;
    }

    switch (button) {
      case plusButton:
        currentOperator = add;
        break;
      case minusButton:
        currentOperator = subtract;
        break;
      case multiplyButton:
        currentOperator = multiply;
        break;
      case divideButton:
        currentOperator = divide;
        break;
      case equalButton:
        currentOperator = "equal";
        break;
    }
  });
});

// Clear button
clearButton.addEventListener("click", () => {
  resetCalculator();
});

// Delete button
deleteButton.addEventListener("click", () => {
  deleteLastDigit();
});

// Start
initializeCalculator();
