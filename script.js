let display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecondNumber = false;

function appendValue(value) {
    // if (!isSecondNumber) {
    //     firstNumber += value;
    //     display.value = firstNumber;
    // } else {
    //     secondNumber += value;
    //     display.value = secondNumber;
    // }

     if (!isSecondNumber) {
        firstNumber += value;
    } else {
        secondNumber += value;
    }

    display.value = firstNumber + operator + secondNumber;
}

function setOperator(op) {
    // if (firstNumber === "") return;

    // operator = op;
    // isSecondNumber = true;

    // display.value = firstNumber + " " + operator + " ";

    if (firstNumber === "") return;

    operator = op;
    isSecondNumber = true;

    display.value = firstNumber + operator;
}

function calculate() {
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);

    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error";
            break;

        case "%":
            result = num1 % num2;
            break;

        default:
            return;
    }

    display.value = result;

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
    isSecondNumber = false;
}

function clearDisplay() {
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecondNumber = false;
}

function deleteLast() {
    if (!isSecondNumber) {
        firstNumber = firstNumber.slice(0, -1);
        display.value = firstNumber;
    } else {
        secondNumber = secondNumber.slice(0, -1);
        display.value = secondNumber;
    }
}
