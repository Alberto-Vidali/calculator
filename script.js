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
let displayedNumber = "0"

const numberKeys = document.querySelectorAll(".number-key");
const operatorKeys = document.querySelectorAll(".operator-key")
const display = document.querySelector(".number-displayed");
const clearButton = document.querySelector(".clear-button");
const equalOperator = document.querySelector(".equal-operator");

numberKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        if (displayedNumber === "0") {
            displayedNumber = key.textContent;
        } else {
            displayedNumber += key.textContent;
        }
        display.textContent = displayedNumber;
    });
});

operatorKeys.forEach((key) => {
    key.addEventListener("click", (event) => {
        if (operand === "") {
            firstNumber = parseInt(displayedNumber);
            displayedNumber = "0";
            display.textContent = "0";
            operand = key.textContent;
        } else {
            operand = key.textContent;
        }
    });
});

clearButton.addEventListener("click", (event) => {
    firstNumber = 0;
    secondNumber = 0;
    operand = "";
    displayedNumber = display.textContent = "0";
});

equalOperator.addEventListener("click", (event) => {
    if (operand !== "") {
        secondNumber = parseInt(displayedNumber);
        let result = operate(firstNumber, operand, secondNumber);
        result = result.toString();
        console.log(result);
        if (result.length > 7) {
            result = parseFloat(result).toFixed(7);
        }
        display.textContent = result;
    }
});