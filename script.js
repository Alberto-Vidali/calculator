function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a , b) {
    return a / b;
}

function operate(firstNumber, operand, secondNumber) {
    switch(operand) {
        case "+":
            return add(firstNumber, secondNumber);
        case "-":
            return subtract(firstNumber, secondNumber);
        case "X":
            return multiply(firstNumber, secondNumber);
        case "/":
            return divide(firstNumber, secondNumber);
    }
}

let firstNumber = 0;
let operand = "";
let secondNumber = 0;

const numberKeys = document.querySelectorAll(".number-key");
const operatorKeys = document.querySelectorAll(".operator-key")
const display = document.querySelector(".number-displayed");
const clearButton = document.querySelector(".clear-button");
const equalOperator = document.querySelector(".equal-operator");

numberKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        if (display.textContent === "0") {
            display.textContent = key.textContent;
        } else {
            display.textContent += key.textContent;
        }
    });
});

operatorKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        if (operand === "") {
            firstNumber = parseInt(display.textContent);
            operand = key.textContent;
        } else {
            secondNumber = parseInt(display.textContent)
            firstNumber = display.textContent = operate(firstNumber, operand, secondNumber);
            secondNumber = 0;
            operand = key.textContent;
        }
        display.textContent = "0";
    });
});

clearButton.addEventListener("click", (event) => {
    firstNumber = 0;
    secondNumber = 0;
    operand = "";
    display.textContent = "0";
});

equalOperator.addEventListener("click", (event) => {
    if (operand !== "") {
        secondNumber = parseInt(display.textContent);
        let result = operate(firstNumber, operand, secondNumber);
        display.textContent = result;
        operand = "";
    }
});