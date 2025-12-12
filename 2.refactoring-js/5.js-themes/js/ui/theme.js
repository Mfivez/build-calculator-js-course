function applyTheme(isDark, toggleButtonEl) {
    document.body.classList.toggle("dark", isDark);

    if (toggleButtonEl) {
        toggleButtonEl.textContent = isDark ? "Mode clair" : "Mode sombre";
    }
}

export function initTheme(toggleButtonEl) {
    // Charger le thème sauvegardé
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    applyTheme(isDark, toggleButtonEl);

    // Au clic, on bascule + on sauvegarde
    toggleButtonEl.addEventListener("click", () => {
        const nowDark = !document.body.classList.contains("dark");
        applyTheme(nowDark, toggleButtonEl);
        localStorage.setItem("theme", nowDark ? "dark" : "light");
    });
}
