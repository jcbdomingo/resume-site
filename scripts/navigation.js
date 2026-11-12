// ============================================================================
// navigation.js
// Builds the shared site navigation and inserts it into <header id="site-header">.
// Every page calls renderNavigation() through main.js, so the navigation
// exists in one place only.
// ============================================================================

// TEMPORARY: replace with the owner's name from content/profile.js (see T034A).
const BRAND_NAME = "Your Name";

// The site's pages. To add a page to the menu, add one line here.
// "pages" lists the files that count as this menu item being the current page.
const NAV_ITEMS = [
  { label: "Home", href: "index.html", pages: ["index.html"] },
  { label: "About", href: "about.html", pages: ["about.html"] },
  { label: "Projects", href: "projects.html", pages: ["projects.html", "project.html"] },
  { label: "Contact", href: "contact.html", pages: ["contact.html"] },
];

// Returns the file name of the page being viewed, for example "about.html".
// At the site root (no file name in the address), that is the home page.
function getCurrentPage() {
  const fileName = window.location.pathname.split("/").pop();
  return fileName === "" ? "index.html" : fileName;
}

// Returns the HTML for one menu link.
function createNavItem(item, currentPage) {
  const isCurrent = item.pages.includes(currentPage);
  const ariaCurrent = isCurrent ? ' aria-current="page"' : "";

  return `<li><a class="site-nav__link" href="${item.href}"${ariaCurrent}>${item.label}</a></li>`;
}

// --- Mobile menu: open/closed state -----------------------------------------
// The state lives in the button's aria-expanded attribute. CSS reads that
// same attribute to show or hide the links, so what users see and what
// screen readers announce always agree.

function isMenuOpen(toggle) {
  return toggle.getAttribute("aria-expanded") === "true";
}

function setMenuOpen(toggle, shouldOpen) {
  toggle.setAttribute("aria-expanded", String(shouldOpen));
}

function setupMenuToggle(nav) {
  const toggle = nav.querySelector(".site-nav__toggle");
  if (!toggle) {
    return;
  }

  // Clicking the button (or pressing Enter / Space on it) opens or closes the menu.
  toggle.addEventListener("click", () => {
    setMenuOpen(toggle, !isMenuOpen(toggle));
  });

  // Pressing Escape anywhere inside the navigation closes the menu
  // and returns focus to the button, so keyboard users do not get lost.
  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen(toggle)) {
      setMenuOpen(toggle, false);
      toggle.focus();
    }
  });
}

// Builds the navigation and puts it into the page header.
// Order inside the nav (also the Tab order): brand, theme switch, menu button, links.
export function renderNavigation() {
  const header = document.getElementById("site-header");
  if (!header) {
    return; // This page has no header container, so there is nothing to do.
  }

  const currentPage = getCurrentPage();
  const links = NAV_ITEMS.map((item) => createNavItem(item, currentPage)).join("");

  header.innerHTML = `
    <nav class="site-nav container" aria-label="Main">
      <a class="site-nav__brand" href="index.html">${BRAND_NAME}</a>

      <button class="theme-switch" type="button" role="switch"
              aria-checked="false" aria-label="Dark mode">
        <span class="theme-switch__thumb" aria-hidden="true">
          <svg class="theme-switch__icon theme-switch__icon--sun"
               width="12" height="12" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
               focusable="false">
            <circle cx="12" cy="12" r="5"/>
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
          <svg class="theme-switch__icon theme-switch__icon--moon"
               width="12" height="12" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
               stroke-linejoin="round" focusable="false">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </span>
      </button>

      <button class="nav-button site-nav__toggle" type="button"
              aria-expanded="false" aria-controls="site-nav-list">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             aria-hidden="true" focusable="false">
          <g class="site-nav__icon-open"><path d="M4 6h16M4 12h16M4 18h16"/></g>
          <g class="site-nav__icon-close"><path d="M6 6l12 12M18 6L6 18"/></g>
        </svg>
        <span>Menu</span>
      </button>

      <ul class="site-nav__list" id="site-nav-list">${links}</ul>
    </nav>
  `;

  setupMenuToggle(header.querySelector(".site-nav"));
}