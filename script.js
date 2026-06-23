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

function operate(num1, operator, num2) {
  switch (operator) {
    case "+":
      return addition(num1, num2);
      break;
    case "-":
      return subtraction(num1, num2);
      break;
    case "*":
      return multiplication(num1, num2);
      break;
    case "/":
      return division(num1, num2);
      break;
    default:
      return alert("Error!");
  }
}

const numbers = document.querySelectorAll(".digit");
const operation = document.querySelectorAll(".operator");
const run = document.querySelector(".equal");
const display = document.querySelector(".display");
const clear = document.querySelector(".clear");

numbers.forEach((button) => {
  button.addEventListener("click", () => {
    if (result === true) {
      display.textContent = "";
      result = false;
    }
    display.textContent += button.textContent;
  });
});

let num1 = 0;
let num2 = 0;
let symbol = "";
let result = false;

operation.forEach((button) => {
  button.addEventListener("click", () => {
    if (symbol === "+" || symbol === "-" || symbol === "*" || symbol === "/") {
      num2 = +display.textContent;
      display.textContent = +operate(num1, symbol, num2).toFixed(2);
      result = true;
    }
    num1 = +display.textContent;
    display.textContent = "";
    symbol = button.textContent;
  });
});

run.addEventListener("click", () => {
  num2 = +display.textContent;
  if (symbol === "") {
    return alert("Select an operator");
  } else if (num2 === 0 && symbol === "/") {
    return (display.textContent = "ERROR");
  }
  display.textContent = +operate(num1, symbol, num2).toFixed(2);
  result = true;
  num1 = +display.textContent;
  symbol = "";
});

clear.addEventListener("click", () => {
  display.textContent = "";
  num1 = 0;
  num2 = 0;
  symbol = "";
});
