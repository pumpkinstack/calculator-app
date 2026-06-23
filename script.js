// ─── Math functions ───────────────────────────────────────────────────────────

function addition(num1, num2) {
  return num1 + num2;
}

function subtraction(num1, num2) {
  return num1 - num2;
}

function multiplication(num1, num2) {
  return num1 * num2;
}

function division(num1, num2) {
  return num1 / num2;
}

// Calls the right math function based on the operator string
function operate(num1, operator, num2) {
  switch (operator) {
    case "+":
      return addition(num1, num2);
    case "-":
      return subtraction(num1, num2);
    case "*":
      return multiplication(num1, num2);
    case "/":
      return division(num1, num2);
    default:
      return alert("Error!");
  }
}

// ─── DOM selectors ────────────────────────────────────────────────────────────

const numbers = document.querySelectorAll(".digit");
const operation = document.querySelectorAll(".operator");
const run = document.querySelector(".equal");
const display = document.querySelector(".display");
const clear = document.querySelector(".clear");
const backspace = document.querySelector(".backspace");

// ─── Calculator state ─────────────────────────────────────────────────────────

let num1 = 0;
let num2 = 0;
let symbol = "";
let result = false; // true when a result is on screen (next digit clears display)

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Rounds a result to max 2 decimal places, dropping trailing zeros
function round(n) {
  return +n.toFixed(2);
}

// Shared equals logic (used by button and keyboard)
function runEquals() {
  num2 = +display.textContent;
  if (symbol === "") return alert("Select an operator");
  if (num2 === 0 && symbol === "/") {
    display.textContent = "ERROR";
    return;
  }
  display.textContent = round(operate(num1, symbol, num2));
  result = true;
  num1 = +display.textContent;
  symbol = "";
}

// Shared operator logic (used by button and keyboard)
function handleOperator(op) {
  // If there's already a pending operation, calculate it first (chaining)
  if (symbol !== "") {
    num2 = +display.textContent;
    display.textContent = round(operate(num1, symbol, num2));
    result = true;
  }
  num1 = +display.textContent;
  display.textContent = "";
  symbol = op;
}

// ─── Digit buttons ────────────────────────────────────────────────────────────

numbers.forEach((button) => {
  button.addEventListener("click", () => {
    if (result) {
      display.textContent = "";
      result = false;
    }
    display.textContent += button.textContent;
  });
});

// ─── Operator buttons ─────────────────────────────────────────────────────────

operation.forEach((button) => {
  button.addEventListener("click", () => handleOperator(button.textContent));
});

// ─── Equals button ────────────────────────────────────────────────────────────

run.addEventListener("click", runEquals);

// ─── Clear button ─────────────────────────────────────────────────────────────

clear.addEventListener("click", () => {
  display.textContent = "";
  num1 = 0;
  num2 = 0;
  symbol = "";
  result = false;
});

// ─── Backspace button ─────────────────────────────────────────────────────────

backspace.addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1);
});

// ─── Keyboard support ─────────────────────────────────────────────────────────

document.addEventListener("keydown", (e) => {
  const key = e.key;

  // Prevent browser from intercepting calculator keys
  if (["/", "="].includes(key)) e.preventDefault();

  if (key >= 0 && key <= 9) {
    // Digit keys
    if (result) {
      display.textContent = "";
      result = false;
    }
    display.textContent += key;
  } else if (key === ".") {
    display.textContent += key;
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    runEquals();
  } else if (key === "Backspace") {
    display.textContent = display.textContent.slice(0, -1);
  }
});
