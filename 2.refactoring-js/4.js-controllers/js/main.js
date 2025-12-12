import { createCalculator } from "./core/calculator.js";
import { getUI, updateDisplay, setActiveOperator } from "./ui/dom.js";
import { bindInputs } from "./controllers/inputs.js";

const calc = createCalculator();
const ui = getUI();

function render() {
    updateDisplay(ui.display, calc.getDisplayValue());
    setActiveOperator(calc.getOperator());
}

bindInputs({ ui, calc, render });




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