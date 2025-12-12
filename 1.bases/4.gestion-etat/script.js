const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentValue;
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;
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

        // Operateurs et "=" : chapitre suivant
    });
});