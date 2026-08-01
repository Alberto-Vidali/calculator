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

function roundDecimals(string) {
    let number = parseFloat(string)

    console.log(string.length)

    if (number % 0.000000001) return number.toFixed(8)
    if (number % 0.00000001) return number.toFixed(7)
    if (number % 0.0000001) return number.toFixed(6)
    if (number % 0.000001) return number.toFixed(5)
    if (number % 0.00001) return number.toFixed(4)
    if (number % 0.0001) return number.toFixed(3)
    if (number % 0.001) return number.toFixed(2)
    if (number % 0.01) return number.toFixed(1)

    return number
}

let firstNumber = 0;
let operand = "";
let secondNumber = 0;
let editNumber = true;
let consecutiveOperand = false;

const numberKeys = document.querySelectorAll(".number-key");
const operatorKeys = document.querySelectorAll(".operator-key");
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
            secondNumber = parseInt(display.textContent);
            firstNumber = display.textContent = roundDecimals(operate(firstNumber, operand, secondNumber).toString());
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
        if (display.textContent.length > 9) {
            display.textContent = roundDecimals(display.textContent)
        }
        operand = "";
        editNumber = false;
    }
});