const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";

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
            updateDisplay();
            return;
        }

        // Chiffres
        if (value) {
            if (currentValue === "0") {
                currentValue = value;
            } else {
                currentValue += value;
            }
            updateDisplay();
            return;
        }

        // Operateurs et "=" : plus tard
    });
});
