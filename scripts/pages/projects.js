import { projects } from "../../content/projects.js";

function createProjectCard(project) {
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
  return card;
}

function renderProjects(containerId, list, emptyMessage) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (list.length === 0) {
    const message = document.createElement("p");
    message.textContent = emptyMessage;
    container.append(message);
    return;
  }

  const grid = document.createElement("div");
  grid.className = "project-grid";
  list.forEach((project) => grid.append(createProjectCard(project)));
  container.append(grid);
}

renderProjects(
  "featured-projects",
  projects.filter((project) => project.featured),
  "No featured projects yet."
);

renderProjects(
  "project-gallery",
  projects.filter((project) => !project.featured),
  "No additional projects yet."
);
