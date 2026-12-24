import { profile } from "../../content/profile.js";
import { skillCategories } from "../../content/skills.js";
import { education } from "../../content/education.js";
import { achievements, experiences } from "../../content/experiences.js";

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

function renderExperiences() {
  const container = document.getElementById("about-experiences");
  if (!container) return;

  experiences.forEach((entry) => {
    const article = document.createElement("article");
    article.className = "entry";

    const heading = document.createElement("h3");
    heading.className = "entry__title";
    heading.textContent = entry.role;

    const organization = document.createElement("p");
    organization.className = "entry__subtitle";
    organization.textContent = entry.organization;

    const period = document.createElement("p");
    period.className = "entry__period";
    period.textContent = entry.period;

    const list = document.createElement("ul");
    entry.description.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    });

    article.append(heading, organization, period, list);
    container.append(article);
  });

  achievements.forEach((entry) => {
    const article = document.createElement("article");
    article.className = "entry";

    const heading = document.createElement("h3");
    heading.className = "entry__title";
    heading.textContent = entry.title;

    const issuer = document.createElement("p");
    issuer.className = "entry__subtitle";
    issuer.textContent = entry.issuer;

    const date = document.createElement("p");
    date.className = "entry__period";
    date.textContent = entry.date;

    const description = document.createElement("p");
    description.textContent = entry.description;

    article.append(heading, issuer, date, description);
    container.append(article);
  });
} 

function renderSkills() {
  const container = document.getElementById("about-skills");
  if (!container) return;

  skillCategories.forEach((group) => {
    const heading = document.createElement("h3");
    heading.className = "entry__title";
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "skill-list";

    group.skills.forEach((skill) => {
      const item = document.createElement("li");
      item.className = "skill-list__item";
      item.textContent = skill.level ? `${skill.name} (${skill.level})` : skill.name;
      list.append(item);
    });

    container.append(heading, list);
  });
}

renderBiography();
renderInterests();
renderEducation();
renderExperiences();
renderSkills(); 
