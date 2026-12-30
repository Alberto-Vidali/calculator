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

function roundDecimals(numberString) {
    if (numberString.length > 11) {
        let decimalSeparatorPosition = 99;

        for (let i = 0; i < numberString.length; i++) {
            if (numberString.charAt(i) === ".") {
                decimalSeparatorPosition = i;
                break;
            }
        }

        if (decimalSeparatorPosition > 11) {
            return Infinity;
        } else {
            let rounded = numberString.slice(0, 11);
            if (rounded.charAt(10) === ".") {
                rounded = numberString.slice(0, 10);
                return rounded
            }
            let stillHaveDecimals = false;
            for (let i = 0; i < rounded.length; i++) {
                if (rounded.charAt(i) === ".") {
                    stillHaveDecimals = true;
                }
            }
            if (!stillHaveDecimals) {
                return Infinity;
            }
            return rounded;
        }
    } else {
        return numberString;
    }
}

let firstOperand = "";
let operator = "";
let secondOperand = "";

let newOperator = false;
let decimalSeparator = false;
let calculationFinished = false;

const display = document.querySelector(".display");

document.querySelectorAll(".number-key").forEach(element => {
    element.addEventListener("click", (_event) => {
        if (calculationFinished) {
            display.textContent = "0";
            firstOperand = "";
            operator = "";
            secondOperand = "";
            calculationFinished = false;
        }

        if (newOperator) {
            firstOperand = display.textContent;
            display.textContent = "0";
            newOperator = false;
            decimalSeparator = false;
        }

        if (display.textContent.length < 11) {
            if (display.textContent === "0") {
                display.textContent = element.textContent;
            } else {
                display.textContent += element.textContent;
            }
    
            if (!operator) {
                firstOperand = display.textContent;
            } else {
                secondOperand = display.textContent;
            }
        }
    });
});

document.querySelectorAll(".operator-key").forEach(element => {
    element.addEventListener("click", () => {
        if (firstOperand && secondOperand) {
            display.textContent = operate(firstOperand, operator, secondOperand);
            display.textContent = roundDecimals(display.textContent);
            firstOperand = display.textContent
            operator = "";
            secondOperand = "";
        }

        if (!newOperator) {
            operator = element.textContent;
            firstOperand = display.textContent;
            newOperator = true;
        } else {
            operator = element.textContent;
        }
    });
});

document.querySelector(".equal-operator").addEventListener("click", () => {
    if (firstOperand && operator && secondOperand) {
        display.textContent = operate(firstOperand, operator, secondOperand);
        display.textContent = roundDecimals(display.textContent);
        decimalSeparator = false;
        calculationFinished = true;
    }
});

document.querySelector(".clear-button").addEventListener("click", () => {
    firstOperand = "";
    operator = "";
    secondOperand = "";
    display.textContent = "0";
});

document.querySelector(".delete-button").addEventListener("click", () => {
    const length = display.textContent.length;
    if (length === 1) {
        display.textContent = "0";
    } else {
        if (display.textContent.charAt(length - 1) === ".") {
            decimalSeparator = false;
        }
        display.textContent = display.textContent.slice(0, length - 1);
    }
    if (!operator) {
        firstOperand = display.textContent;
    } else {
        secondOperand = display.textContent;
    }
});

document.querySelectorAll(".decimal-key").forEach((element) => {
    element.addEventListener("click", () => {
        if (!decimalSeparator) {
            display.textContent += ".";
            decimalSeparator = true;
        }
    })
});
