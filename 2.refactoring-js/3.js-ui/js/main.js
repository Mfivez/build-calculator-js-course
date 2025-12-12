import { createCalculator } from "./core/calculator.js";
import { getUI, updateDisplay, setActiveOperator } from "./ui/dom.js";

const calc = createCalculator();
const ui = getUI();

function render() {
    updateDisplay(ui.display, calc.getDisplayValue());
    setActiveOperator(calc.getOperator());
}

ui.buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        calc.dispatch({
            value: btn.dataset.value ?? null,
            op: btn.dataset.op ?? null,
            action: btn.dataset.action ?? null,
        });
        render();
    });
});

document.addEventListener("keydown", (e) => {
    const key = e.key;

    if (key >= "0" && key <= "9") {
        calc.dispatch({ value: key });
        render();
        return;
    }

    if (key === "+") { calc.dispatch({ op: "+" }); render(); return; }
    if (key === "-") { calc.dispatch({ op: "-" }); render(); return; }
    if (key === "*") { calc.dispatch({ op: "×" }); render(); return; }
    if (key === "/") { calc.dispatch({ op: "÷" }); render(); return; }

    if (key === ".") { calc.dispatch({ action: "decimal" }); render(); return; }

    if (key === "Enter" || key === "=") {
        e.preventDefault();
        calc.dispatch({ action: "equals" });
        render();
        return;
    }

    if (key === "Backspace") { calc.dispatch({ action: "delete" }); render(); return; }
    if (key === "Escape") { calc.dispatch({ action: "clear" }); render(); return; }
});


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