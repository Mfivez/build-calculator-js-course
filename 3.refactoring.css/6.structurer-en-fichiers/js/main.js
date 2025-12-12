import { createCalculator } from "./core/calculator.js";
import { getUI, updateDisplay, setActiveOperator } from "./ui/dom.js";
import { bindInputs } from "./controllers/inputs.js";
import { initTheme } from "./ui/theme.js";

const calc = createCalculator();
const ui = getUI();

function render() {
    updateDisplay(ui.display, calc.getDisplayValue());
    setActiveOperator(calc.getOperator());
}

initTheme(ui.themeToggle);
bindInputs({ ui, calc, render });
