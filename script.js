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
let editNumber = true;
let consecutiveOperand = false;

const numberKeys = document.querySelectorAll(".number-key");
const operatorKeys = document.querySelectorAll(".operator-key")
const display = document.querySelector(".number-displayed");
const clearButton = document.querySelector(".clear-button");
const equalOperator = document.querySelector(".equal-operator");

numberKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        consecutiveOperand = false;
        if (!editNumber) {
            display.textContent = "0";
            editNumber = true;
        }
        if (display.textContent === "0") {
            display.textContent = key.textContent;
        } else {
            display.textContent += key.textContent;
        }
    });
});

operatorKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        editNumber = false;
        if (operand === "") {
            firstNumber = parseInt(display.textContent);
            operand = key.textContent;
            consecutiveOperand = true;
        } else if (!consecutiveOperand) {
            secondNumber = parseInt(display.textContent)
            firstNumber = display.textContent = operate(firstNumber, operand, secondNumber);
            operand = key.textContent;
        }
    });
});

clearButton.addEventListener("click", (event) => {
    firstNumber = 0;
    secondNumber = 0;
    operand = "";
    display.textContent = "0";
});

equalOperator.addEventListener("click", (event) => {
    if (operand !== "" && editNumber) {
        secondNumber = parseInt(display.textContent);
        let result = operate(firstNumber, operand, secondNumber);
        display.textContent = result;
        operand = "";
        editNumber = false;
    }
});