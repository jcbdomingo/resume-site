// ============================================================================
// components.js
// Reusable interface pieces shared by every page.
// Right now: the footer, and a helper that makes text safe to put into HTML.
// ============================================================================

import { profile } from "../content/profile.js";

// Replaces characters that have special meaning in HTML (like < and ")
// with harmless codes, so text is shown exactly as written.
// Use it on every value that is put inside an HTML template.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Returns the HTML for one footer link.
function createFooterLink(label, url) {
  return `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`;
}

// Builds the footer and puts it into <footer id="site-footer">.
// The name and links come from content/profile.js.
export function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) {
    return; // This page has no footer container, so there is nothing to do.
  }

  const links = [
    { label: "GitHub", url: profile.github },
    { label: "LinkedIn", url: profile.linkedin },
    { label: "Email", url: `mailto:${profile.email}` },
    ...profile.otherLinks, // any extra links added in profile.js
  ];

  const linkItems = links.map((link) => createFooterLink(link.label, link.url)).join("");
  const year = new Date().getFullYear();

  footer.innerHTML = `
    <div class="container site-footer__inner">
      <p>&copy; ${year} ${escapeHtml(profile.name)}</p>
      <ul class="site-footer__links">${linkItems}</ul>
    </div>
  `;
}