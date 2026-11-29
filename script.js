
const display = document.getElementById("display");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

// Display Update
function updateDisplay() {
    display.value = currentInput;
}

// Number Click
function appendNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (currentInput === "0" || shouldReset) {
        currentInput = number;
        shouldReset = false;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Decimal Click
function appendDecimal() {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Operator Click
function chooseOperator(op) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = op;
    shouldReset = true;
}

// Calculate Result
function calculate() {
    if (operator === null || shouldReset) return;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = prev + current;
            break;

        case "-":
            result = prev - current;
            break;

        case "*":
            result = prev * current;
            break;

        case "/":
            result = current === 0 ? "Error" : prev / current;
            break;
    }

    if (typeof result === "number") {
        result = Number(result.toFixed(10));
    }

    currentInput = String(result);

    operator = null;
    previousInput = "";
    shouldReset = true;

    updateDisplay();
}

// Clear All
function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;

    updateDisplay();
}

// Plus Minus
function toggleSign() {
    if (currentInput === "Error" || currentInput === "0") return;

    currentInput = String(parseFloat(currentInput) * -1);

    updateDisplay();
}

// Percentage
function percentage() {
    if (currentInput === "Error") return;

    currentInput = String(parseFloat(currentInput) / 100);

    updateDisplay();
}

// Disable Keyboard Typing
display.readOnly = true;

display.addEventListener("keydown", function(event) {
    event.preventDefault();
});

updateDisplay();
