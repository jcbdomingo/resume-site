// ============================================================================
// theme-init.js
// Chooses the color theme BEFORE the page is drawn, to avoid a flash of the
// wrong colors. This is a regular (non-module) script, loaded at the top of
// every page's <head>, above the stylesheets.
//
// Priority:
//   1. The visitor's saved choice (localStorage), if valid.
//   2. Otherwise, the system color preference.
//
// The result is stored as data-theme="light" or "dark" on the <html> element,
// which the CSS in global.css uses. The toggle button and saving a new choice
// are handled later by theme.js. Keep STORAGE_KEY the same in both files.
// ============================================================================

(function () {
  const STORAGE_KEY = "theme";
  let theme = null;

  // 1. Use the saved choice, if there is one and it is valid.
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      theme = saved;
    }
  } catch (error) {
    // localStorage can be blocked by privacy settings. Ignore and continue.
  }

  // 2. Otherwise follow the system preference.
  if (theme === null) {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme = prefersDark ? "dark" : "light";
  }

  document.documentElement.setAttribute("data-theme", theme);
})();