export function createCalculator() {
    let currentValue = "0";
    let previousValue = null;
    let operator = null;
    let shouldResetDisplay = false;
    let expressionValue = "";

    function calculate(a, b, op) {
        const numA = Number(a);
        const numB = Number(b);

        if (Number.isNaN(numA) || Number.isNaN(numB)) return 0;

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

    function clear() {
        currentValue = "0";
        previousValue = null;
        operator = null;
        shouldResetDisplay = false;
        expressionValue = "";
    }

    function del() {
        if (shouldResetDisplay) return;

        if (currentValue.length <= 1) currentValue = "0";
        else currentValue = currentValue.slice(0, -1);
    }

    function decimal() {
        if (shouldResetDisplay) {
            currentValue = "0.";
            shouldResetDisplay = false;
            return;
        }
        if (!currentValue.includes(".")) currentValue += ".";
    }

    function digit(value) {
        if (expressionValue.endsWith("=")) {
            expressionValue = "";
        }

        // Après "Erreur", repartir proprement
        if (currentValue === "Erreur") currentValue = "0";

        if (shouldResetDisplay) {
            currentValue = value;
            shouldResetDisplay = false;
            return;
        }

        if (currentValue === "0") currentValue = value;
        else currentValue += value;
    }

    function op(nextOp) {
        // Double opérateur : on remplace
        if (operator && shouldResetDisplay) {
            operator = nextOp;
            return;
        }

        // Chaînage (chapitre 8) : si on a déjà une opération en cours, on calcule
        if (previousValue !== null && operator !== null) {
            const result = calculate(previousValue, currentValue, operator);
            currentValue = String(result);
            previousValue = currentValue;
        } else {
            previousValue = currentValue;
        }

        operator = nextOp;
        expressionValue = `${previousValue} ${operator}`;
        shouldResetDisplay = true;
    }

    function equals() {
        if (!operator || previousValue === null) return;
        if (shouldResetDisplay) return;

        const result = calculate(previousValue, currentValue, operator);

        currentValue = String(result);
        const expr = `${previousValue} ${operator} ${currentValue} =`;
        previousValue = null;
        operator = null;
        shouldResetDisplay = true;
    }

    function getExpression() {
        // si on vient de faire "=" on garde l'expression figée
        if (expressionValue.endsWith("=")) return expressionValue;

        // si on a une opération en cours : "prev op" ou "prev op current"
        if (previousValue !== null && operator !== null) {
            if (shouldResetDisplay) return `${previousValue} ${operator}`;
            return `${previousValue} ${operator} ${currentValue}`;
        }

        // sinon : rien (ou currentValue si tu veux)
        return "";
    }

    // Une seule entrée publique : dispatch
    function dispatch({ value = null, op: opSymbol = null, action = null } = {}) {
        if (action === "clear") clear();
        else if (action === "delete") del();
        else if (action === "decimal") decimal();
        else if (action === "equals") equals();
        else if (value !== null) digit(String(value));
        else if (opSymbol !== null) op(String(opSymbol));
    }

    function getDisplayValue() {
        return String(currentValue);
    }

    function getOperator() {
        return operator; // "+" | "-" | "×" | "÷" | null
    }

    return {
        dispatch,
        getDisplayValue,
        getOperator,
        getExpression,
        clear,
    };
}