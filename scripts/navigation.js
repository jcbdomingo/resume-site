// ============================================================================
// navigation.js
// Builds the shared site navigation and inserts it into <header id="site-header">.
// Every page calls renderNavigation() through main.js, so the navigation
// exists in one place only.
// ============================================================================

// TEMPORARY: replace with the owner's name from content/profile.js (see T034A).
const BRAND_NAME = "Carlo Domingo";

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

// Builds the navigation and puts it into the page header.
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
      <ul class="site-nav__list">${links}</ul>
    </nav>
  `;
}