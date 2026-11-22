import { profile } from "../../content/profile.js";

function createLink(label, url, external) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = url;
  link.textContent = label;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  item.append(link);
  return item;
}

function renderEmail() {
  const container = document.getElementById("contact-email");
  if (!container || !profile.email) return;

  const heading = document.createElement("h2");
  heading.className = "contact__heading";
  heading.textContent = "Email";

  const link = document.createElement("a");
  link.href = `mailto:${profile.email}`;
  link.textContent = profile.email;

  container.append(heading, link);
}

function renderLinks() {
  const container = document.getElementById("contact-links");
  if (!container) return;

  const links = [];
  if (profile.github) links.push({ label: "GitHub", url: profile.github });
  if (profile.linkedin) links.push({ label: "LinkedIn", url: profile.linkedin });
  (profile.otherLinks || []).forEach((entry) => links.push(entry));

  if (links.length === 0) return;

  const heading = document.createElement("h2");
  heading.className = "contact__heading";
  heading.textContent = "Professional Links";

  const list = document.createElement("ul");
  list.className = "contact__list";
  links.forEach((entry) => list.append(createLink(entry.label, entry.url, true)));

  container.append(heading, list);
}

renderEmail();
renderLinks();