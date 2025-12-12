export function getUI() {
    const expression = document.querySelector("#expression");
    const display = document.querySelector("#display");
    const buttons = document.querySelectorAll(".buttons button");
    const themeToggle = document.querySelector("#themeToggle");

    return { expression, display, buttons, themeToggle };
}

export function updateExpression(expressionEl, text) {
    if (!expressionEl) return;
    expressionEl.textContent = text || "";
}

export function updateDisplay(displayEl, text) {
    const maxLen = 12;
    const str = String(text);

    displayEl.textContent = str.length > maxLen
        ? str.slice(0, maxLen)
        : str;
}

export function clearActiveOperator() {
    document.querySelectorAll("button[data-op]")
        .forEach((b) =>
            b.classList.remove("active-op")
        );
}

export function setActiveOperator(opSymbol) {
    clearActiveOperator();

    if (!opSymbol) return;

    const btn = document.querySelector(`button[data-op="${opSymbol}"]`);

    if (btn) btn.classList.add("active-op");
}
