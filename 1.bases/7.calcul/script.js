const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentValue;
}

function calculate(a, b, op) {
    const numA = Number(a);
    const numB = Number(b);

    if (Number.isNaN(numA) || Number.isNaN(numB)) {
        return 0;
    }

    switch (op) {
        case "+":
            return numA + numB;
        case "-":
            return numA - numB;
        case "×":
            return numA * numB;
        case "÷":
            if (numB === 0) return "Erreur";
            return numA / numB;
        default:
            return numB;
    }
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;
        const op = btn.dataset.op;
        const action = btn.dataset.action;

        // Clear
        if (action === "clear") {
            currentValue = "0";
            previousValue = null;
            operator = null;
            shouldResetDisplay = false;
            updateDisplay();
            return;
        }

        // Chiffres
        if (value) {
            if (shouldResetDisplay) {
                currentValue = value;
                shouldResetDisplay = false;
            } else if (currentValue === "0") {
                currentValue = value;
            } else {
                currentValue += value;
            }
            updateDisplay();
            return;
        }

        // Opérateurs
        if (op) {
            if (operator && shouldResetDisplay) {
                operator = op;
                return;
            }

            if (previousValue === null) {
                previousValue = currentValue;
            }

            operator = op;
            shouldResetDisplay = true;
            return;
        }

        // Equals
        if (action === "equals") {
            if (!operator || previousValue === null) return;
            if (shouldResetDisplay) return;

            const result = calculate(previousValue, currentValue, operator);

            currentValue = String(result);
            previousValue = null;
            operator = null;
            shouldResetDisplay = true;

            updateDisplay();
            return;
        }
    });
});
