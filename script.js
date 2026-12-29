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
    return a / b;
}

function modulus(a, b) {
    return a % b;
}

function operate(a, operator, b) {
    const firstNumber = parseFloat(a)
    const secondNumber = parseFloat(b);

    console.log(firstNumber, secondNumber)

    switch (operator) {
        case "+":
            return add(firstNumber, secondNumber);
        case "-":
            return subtract(firstNumber, secondNumber);
        case "X":
            return multiply(firstNumber, secondNumber);
        case "/":
            return divide(firstNumber, secondNumber);
        case "%":
            return modulus(firstNumber, secondNumber)
        default:
            console.log("Unexpected operand, returning 0");
            return 0;
    }

}

let firstOperand = "0";
let operator = "";
let secondOperand = "0";

const display = document.querySelector(".display");

document.querySelectorAll(".number-key").forEach(element => {
    element.addEventListener("click", (_event) => {
        if (display.textContent === "0") {
            display.textContent = element.textContent;
        } else {
            display.textContent += element.textContent;
        }
    });
});

document.querySelectorAll(".operator-key").forEach(element => {
    element.addEventListener("click", (_event) => {

        if (firstOperand !== "0") {
            display.textContent = operate(firstOperand, element.textContent, display.textContent);
        } else {
            operator = element.textContent;
            firstOperand = display.textContent;
            display.textContent = "0";
        }


        
        
    });
});

