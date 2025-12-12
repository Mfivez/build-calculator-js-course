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

        // Delete (efface le dernier caractère)
        if (action === "delete") {
            // Si on vient d'appuyer sur un opérateur ou après "=", on ne supprime pas
            if (shouldResetDisplay) return;

            if (currentValue.length <= 1) {
                currentValue = "0";
            } else {
                currentValue = currentValue.slice(0, -1);
            }

            updateDisplay();
            return;
        }

        // Décimale
        if (action === "decimal") {
            // Si on vient de choisir un opérateur ou juste après "=", on démarre un nouveau nombre
            if (shouldResetDisplay) {
                currentValue = "0.";
                shouldResetDisplay = false;
                updateDisplay();
                return;
            }

            // Empêche deux points
            if (!currentValue.includes(".")) {
                currentValue += ".";
                updateDisplay();
            }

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
            // Si l'utilisateur clique plusieurs opérateurs d'affilée, on remplace l'opérateur
            if (operator && shouldResetDisplay) {
                operator = op;
                return;
            }

            // Si on a déjà un calcul en cours (previousValue + operator),
            // et qu'on vient de taper un second nombre, on calcule tout de suite
            if (previousValue !== null && operator !== null) {
                const result = calculate(previousValue, currentValue, operator);
                currentValue = String(result);
                previousValue = currentValue; // le résultat devient la base pour la suite
            } else {
                // Premier opérateur : on stocke la valeur actuelle
                previousValue = currentValue;
            }

            operator = op;
            shouldResetDisplay = true;
            updateDisplay(); // important : afficher le résultat intermédiaire si on a calculé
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
