
// =========================================
// DAYANG PORTFOLIO
// THEME CONTROLLER
// =========================================


// ================= SELECT ELEMENTS =================

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const rootElement = document.documentElement;

const THEME_KEY = "dayang-theme";


// ================= GET SAVED THEME =================

function getSavedTheme() {

    try {

        const savedTheme =
            localStorage.getItem(THEME_KEY);

        if (savedTheme === "light" ||
            savedTheme === "dark") {

            return savedTheme;
        }

    } catch (error) {

        console.warn(
            "Theme storage is unavailable."
        );
    }

    return "dark";
}


// ================= APPLY THEME =================

function applyTheme(theme) {

    const selectedTheme =
        theme === "light" ? "light" : "dark";

    rootElement.setAttribute(
        "data-theme",
        selectedTheme
    );

    const isLight = selectedTheme === "light";


    // Update button icon

    themeIcon.textContent =
        isLight ? "☾" : "☀";


    // Update accessibility attributes

    const buttonLabel =
        isLight
            ? "Switch to dark mode"
            : "Switch to light mode";

    themeToggle.setAttribute(
        "aria-label",
        buttonLabel
    );

    themeToggle.setAttribute(
        "aria-pressed",
        String(isLight)
    );

    themeToggle.title = buttonLabel;


    // Save user preference

    try {

        localStorage.setItem(
            THEME_KEY,
            selectedTheme
        );

    } catch (error) {

        console.warn(
            "Unable to save theme preference."
        );
    }
}


// ================= INITIALIZE THEME =================

applyTheme(getSavedTheme());


// ================= THEME SWITCH =================

themeToggle.addEventListener("click", () => {

    const currentTheme =
        rootElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark"
            ? "light"
            : "dark";

    applyTheme(newTheme);


    // Restart icon animation

    themeToggle.classList.remove("is-switching");

    void themeToggle.offsetWidth;

    themeToggle.classList.add("is-switching");

});


// ================= CLEAN UP ANIMATION =================

themeIcon.addEventListener("animationend", () => {

    themeToggle.classList.remove("is-switching");

});
