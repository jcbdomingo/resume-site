// ============================================================================
// theme.js
// Handles the theme switch, saving the visitor's choice, and following
// system changes when the visitor has not made a choice.
//
// The initial theme is chosen earlier by theme-init.js (before the page is
// drawn). Keep STORAGE_KEY the same in both files.
// ============================================================================

const STORAGE_KEY = "theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const TRANSITION_CLASS = "theme-changing"; // styled in components.css
const TRANSITION_MS = 300;

// Returns "light" or "dark" if the visitor has saved a choice, otherwise null.
function getSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch (error) {
    return null; // localStorage can be blocked by privacy settings
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (error) {
    // Ignore: the theme still changes, it just will not be remembered.
  }
}

// The theme currently shown, read from the <html> element.
function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// Switches the theme. The temporary class lets the colors fade smoothly.
function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.add(TRANSITION_CLASS);
  root.setAttribute("data-theme", theme);
  window.setTimeout(() => root.classList.remove(TRANSITION_CLASS), TRANSITION_MS);
}

// Moves the switch to match the current theme (on = dark) and tells
// screen readers its state through aria-checked.
function updateSwitch(themeSwitch) {
  if (!themeSwitch) {
    return;
  }
  themeSwitch.setAttribute("aria-checked", String(getCurrentTheme() === "dark"));
}

export function initTheme() {
  const themeSwitch = document.querySelector(".theme-switch");
  updateSwitch(themeSwitch);

  // A click is a deliberate choice, so it is saved.
  if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
      const newTheme = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      saveTheme(newTheme);
      updateSwitch(themeSwitch);
    });
  }

  // If the visitor has not chosen a theme, follow changes to the system setting.
  window.matchMedia(DARK_QUERY).addEventListener("change", (event) => {
    if (getSavedTheme() === null) {
      applyTheme(event.matches ? "dark" : "light");
      updateSwitch(themeSwitch);
    }
  });
}