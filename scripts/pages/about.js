import { profile } from "../../content/profile.js";
import { education } from "../../content/education.js";

function renderBiography() {
  const container = document.getElementById("about-biography");
  if (!container) return;

  profile.biography.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    container.append(paragraph);
  });
}

function renderInterests() {
  const container = document.getElementById("about-interests");
  if (!container) return;

  const list = document.createElement("ul");
  list.className = "skill-list";

  profile.interests.forEach((interest) => {
    const item = document.createElement("li");
    item.className = "skill-list__item";
    item.textContent = interest;
    list.append(item);
  });

  container.append(list);
} 
function renderEducation() {
  const container = document.getElementById("about-education");
  if (!container) return;

  education.forEach((entry) => {
    const article = document.createElement("article");
    article.className = "entry";

    const heading = document.createElement("h3");
    heading.className = "entry__title";
    heading.textContent = entry.institution;

    const program = document.createElement("p");
    program.className = "entry__subtitle";
    program.textContent = entry.program;

    const period = document.createElement("p");
    period.className = "entry__period";
    period.textContent = entry.period;

    const list = document.createElement("ul");
    entry.details.forEach((detail) => {
      const item = document.createElement("li");
      item.textContent = detail;
      list.append(item);
    });

    article.append(heading, program, period, list);
    container.append(article);
  });
}

renderBiography();
renderInterests();
renderEducation();