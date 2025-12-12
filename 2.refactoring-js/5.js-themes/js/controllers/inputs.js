export function bindInputs({ ui, calc, render }) {
    // Clic boutons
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

    // Clavier
    document.addEventListener("keydown", (e) => {
        const key = e.key;

        // Chiffres
        if (key >= "0" && key <= "9") {
            calc.dispatch({ value: key });
            render();
            return;
        }

        // Opérateurs
        if (key === "+") { calc.dispatch({ op: "+" }); render(); return; }
        if (key === "-") { calc.dispatch({ op: "-" }); render(); return; }
        if (key === "*") { calc.dispatch({ op: "×" }); render(); return; }
        if (key === "/") { calc.dispatch({ op: "÷" }); render(); return; }

        // Décimale
        if (key === ".") { calc.dispatch({ action: "decimal" }); render(); return; }

        // Equals
        if (key === "Enter" || key === "=") {
            e.preventDefault();
            calc.dispatch({ action: "equals" });
            render();
            return;
        }

        // Delete / Clear
        if (key === "Backspace") { calc.dispatch({ action: "delete" }); render(); return; }
        if (key === "Escape") { calc.dispatch({ action: "clear" }); render(); return; }
    });
}
