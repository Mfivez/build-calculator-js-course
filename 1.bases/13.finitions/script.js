const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".buttons button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
    const maxLen = 12;
    const text = String(currentValue);

    // Si c'est long, on coupe (simple). Plus tard on peut améliorer avec arrondi/format.
    display.textContent = text.length > maxLen ? text.slice(0, maxLen) : text;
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

function handleInput({ value = null, op = null, action = null }) {
    // Clear
    if (action === "clear") {
        currentValue = "0";
        previousValue = null;
        operator = null;
        clearActiveOperator();
        shouldResetDisplay = false;
        updateDisplay();
        return;
    }

    // Delete
    if (action === "delete") {
        if (shouldResetDisplay) return;

        if (currentValue.length <= 1) {
            currentValue = "0";
        } else {
            currentValue = currentValue.slice(0, -1);
        }
        updateDisplay();
        return;
    }

    // Decimal
    if (action === "decimal") {
        if (shouldResetDisplay) {
            currentValue = "0.";
            shouldResetDisplay = false;
            updateDisplay();
            return;
        }

        if (!currentValue.includes(".")) {
            currentValue += ".";
            updateDisplay();
        }
        return;
    }

    // Chiffres
    if (value !== null) {
        if (currentValue === "Erreur") {
            currentValue = "0";
        }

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

    // Opérateurs (version chainée du chapitre 8)
    if (op !== null) {
        if (operator && shouldResetDisplay) {
            operator = op;
            setActiveOperator(op);
            return;
        }

        if (previousValue !== null && operator !== null) {
            const result = calculate(previousValue, currentValue, operator);
            currentValue = String(result);
            previousValue = currentValue;
        } else {
            previousValue = currentValue;
        }

        operator = op;
        setActiveOperator(op);
        shouldResetDisplay = true;
        updateDisplay();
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
        clearActiveOperator();
        shouldResetDisplay = true;

        updateDisplay();
        return;
    }
}

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        handleInput({
            value: btn.dataset.value ?? null,
            op: btn.dataset.op ?? null,
            action: btn.dataset.action ?? null,
        });
    });
});

document.addEventListener("keydown", (e) => {
    const key = e.key;

    // Chiffres
    if (key >= "0" && key <= "9") {
        handleInput({ value: key });
        return;
    }

    // Opérateurs
    if (key === "+") return handleInput({ op: "+" });
    if (key === "-") return handleInput({ op: "-" });
    if (key === "*") return handleInput({ op: "×" });
    if (key === "/") return handleInput({ op: "÷" });

    // Décimale
    if (key === ".") return handleInput({ action: "decimal" });

    // Equals
    if (key === "Enter" || key === "=") {
        e.preventDefault(); // évite certains comportements par défaut
        return handleInput({ action: "equals" });
    }

    // Delete / Clear
    if (key === "Backspace") return handleInput({ action: "delete" });
    if (key === "Escape") return handleInput({ action: "clear" });
});

const themeToggle = document.querySelector("#themeToggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
}

// Au chargement : récupérer le thème sauvegardé
const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme === "dark");

// Au clic : basculer
themeToggle.addEventListener("click", () => {
    const isDarkNow = !document.body.classList.contains("dark");
    applyTheme(isDarkNow);
    localStorage.setItem("theme", isDarkNow ? "dark" : "light");
});

function clearActiveOperator() {
    document.querySelectorAll("button[data-op]")
        .forEach((b) => b.classList.remove("active-op"));
}

function setActiveOperator(opSymbol) {
    clearActiveOperator();
    const btn = document.querySelector(`button[data-op="${opSymbol}"]`);
    if (btn) btn.classList.add("active-op");
}