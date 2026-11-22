import { profile } from "../../content/profile.js";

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

renderBiography();
renderInterests();