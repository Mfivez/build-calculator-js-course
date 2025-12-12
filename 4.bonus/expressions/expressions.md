## 1) HTML : ajouter une 2e ligne d’affichage (expression)

Dans `index.html`, juste au-dessus de ton `#display`, ajoute :

```html
<div class="expression" id="expression"></div>
<div class="display" id="display">0</div>
```

---

## 2) CSS : styliser la ligne expression (petite, discrète)

Ajoute dans ton CSS (dans le fichier “calculator” ou “display”) :

```css
.expression {
    height: 28px;
    padding: 8px 12px;
    border-radius: var(--radius-md) var(--radius-md) 0 0;

    background: var(--display-bg);
    color: rgba(255, 255, 255, 0.65);

    display: flex;
    justify-content: flex-end;
    align-items: center;

    font-size: 14px;
    font-weight: 600;

    overflow: hidden;
    white-space: nowrap;
}

.display { 
    height: var(--display-h);
    padding: 12px;
    border-radius: 0 0 var(--radius-md) var(--radius-md) ;

    background: var(--display-bg);
    color: var(--display-fg);

    display: flex;
    justify-content: flex-end;
    align-items: center;

    font-size: 32px;
    font-weight: 600;
    overflow: hidden;

    transition: background 900ms ease, box-shadow 900ms ease;
}
```

> Comme tu utilises des variables, ça marche en clair/dark automatiquement.

---

## 3) UI : `ui/dom.js` doit aussi récupérer `#expression`

Dans `js/ui/dom.js`, adapte `getUI()` :

```js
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
```

---

## 4) Core : exposer une “expression” (moteur)

Dans `js/core/calculator.js`, ajoute une variable :

```js
let expressionValue = "";
```

### A) Mets à jour `clear()` pour vider l’expression

```js
function clear() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  shouldResetDisplay = false;
  expressionValue = "";
}
```

### B) Mets à jour `digit()` : si on repart après un “=”, on efface l’expression

Au début de `digit(value)` :

```js
if (expressionValue.endsWith("=")) {
  expressionValue = "";
}
```

### C) Mets à jour `op(nextOp)` pour afficher `previous op`

À la fin de `op(nextOp)` (juste avant de sortir), ajoute :

```js
expressionValue = `${previousValue} ${operator}`;
```

### D) Mets à jour `equals()` pour figer l’expression avec `=`

Juste avant de “vider” `previousValue/operator`, construis l’expression :

```js
const expr = `${previousValue} ${operator} ${currentValue} =`;
```

Puis après le calcul :

```js
expressionValue = expr;
```

### E) Expose une méthode `getExpression()`

Ajoute en bas :

```js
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
```

Et retourne-le dans l’objet :

```js
return {
  dispatch,
  getDisplayValue,
  getOperator,
  getExpression,
  clear,
};
```

---

## 5) Main : rendre l’expression à chaque action

Dans `js/main.js`, dans `render()` ajoute la ligne d’expression :

```js
import { getUI, updateDisplay, updateExpression, setActiveOperator } from "./ui/dom.js";

function render() {
  updateExpression(ui.expression, calc.getExpression());
  updateDisplay(ui.display, calc.getDisplayValue());
  setActiveOperator(calc.getOperator());
}
```

---

### Résultat attendu

* Tu tapes `1` → expression vide (ou tu peux choisir d’afficher `1`)
* Tu appuies `+` → expression : `1 +`
* Tu tapes `2` → expression : `1 + 2`
* Tu appuies `=` → expression : `1 + 2 =` et résultat en dessous
