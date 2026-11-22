// ============================================================================
// home.js
// Fills in the home page using the data in content/.
// So far: the hero section. Skills, projects, and the contact preview
// are added in later tasks.
// ============================================================================

import { profile } from "../../content/profile.js";
import { skillCategories } from "../../content/skills.js"; 
import { projects } from "../../content/projects.js"; 
import { certificates } from "../../content/certificates.js";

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

  container.className = "about-preview";
  container.append(paragraph, link);
} 

function renderFeaturedSkills() {
  const container = document.getElementById("featured-skills");
  if (!container) return;

  const featured = skillCategories.flatMap((group) =>
    group.skills.filter((skill) => skill.featured)
  );

  const list = document.createElement("ul");
  list.className = "skill-list";

  featured.forEach((skill) => {
    const item = document.createElement("li");
    item.className = "skill-list__item";
    item.textContent = skill.level ? `${skill.name} (${skill.level})` : skill.name;
    list.append(item);
  });

  container.append(list);
} 

function renderFeaturedProjects() {
  const container = document.getElementById("featured-projects");
  if (!container) return;

  const grid = document.createElement("div");
  grid.className = "project-grid";

  projects
    .filter((project) => project.featured)
    .forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const image = document.createElement("img");
      image.className = "project-card__image";
      image.src = project.thumbnail.src;
      image.alt = project.thumbnail.alt;
      image.loading = "lazy";

      const title = document.createElement("h3");
      title.className = "project-card__title";
      const link = document.createElement("a");
      link.href = `project.html?id=${encodeURIComponent(project.id)}`;
      link.textContent = project.title;
      title.append(link);

      const summary = document.createElement("p");
      summary.className = "project-card__summary";
      summary.textContent = project.summary;

      const tags = document.createElement("ul");
      tags.className = "project-card__tags";
      project.technologies.forEach((tech) => {
        const tag = document.createElement("li");
        tag.textContent = tech;
        tags.append(tag);
      });

      card.append(image, title, summary, tags);
      grid.append(card);
    });

  container.append(grid);
} 

function renderContactPreview() {
  const container = document.getElementById("contact-preview");
  if (!container) return;

  const intro = document.createElement("p");
  intro.textContent = "Want to work together or just say hello? Reach out.";

  const email = document.createElement("a");
  email.href = `mailto:${profile.email}`;
  email.textContent = profile.email;

  const more = document.createElement("a");
  more.href = "contact.html";
  more.textContent = "More ways to get in touch";

  container.className = "contact-preview";
  container.append(intro, email, more);
} 

function renderCertificates() {
  const section = document.getElementById("certificates");
  const container = document.getElementById("certificate-list");
  if (!section || !container) return;

  if (certificates.length === 0) {
    section.hidden = true;
    return;
  }

  const grid = document.createElement("div");
  grid.className = "certificate-grid";

  certificates.forEach((certificate) => {
    const card = document.createElement("article");
    card.className = "certificate-card";

    const title = document.createElement("h3");
    title.className = "certificate-card__title";
    const link = document.createElement("a");
    link.href = certificate.file;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = certificate.title;
    link.setAttribute("aria-label", `${certificate.title} (opens in a new tab)`);
    title.append(link);

    const issuer = document.createElement("p");
    issuer.className = "certificate-card__issuer";
    issuer.textContent = certificate.issuer;

    const date = document.createElement("p");
    date.className = "certificate-card__date";
    date.textContent = certificate.date;

    const description = document.createElement("p");
    description.className = "certificate-card__description";
    description.textContent = certificate.description;

    card.append(title, issuer, date, description);
    grid.append(card);
  });

  container.append(grid);
}

renderHero();
renderAbout();
renderFeaturedSkills();
renderFeaturedProjects();
renderContactPreview();
renderCertificates(); 

