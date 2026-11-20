// ============================================================================
// home.js
// Fills in the home page using the data in content/.
// So far: the hero section. Skills, projects, and the contact preview
// are added in later tasks.
// ============================================================================

import { profile } from "../../content/profile.js";

// Puts plain text into the element with the given id.
// textContent treats the value as text, never as HTML, so it is always safe.
function setText(id, text) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = text;
  }
}

function renderHero() {
  setText("hero-name", profile.name);
  setText("hero-intro", profile.introduction);

  const image = document.getElementById("hero-image");
  if (image) {
    image.src = profile.profileImage;
    image.alt = profile.profileImageAlt;
  }

  const resumeLink = document.getElementById("hero-resume");
  if (resumeLink) {
    resumeLink.href = profile.resumePath;
  }
} 

function renderAbout() {
  const container = document.getElementById("about-preview");
  if (!container) return;

  const paragraph = document.createElement("p");
  paragraph.textContent = profile.biography[0];

  const link = document.createElement("a");
  link.href = "about.html";
  link.textContent = "Read more about me";

  container.append(paragraph, link);
}

renderHero();
renderAbout();
