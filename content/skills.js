// ============================================================================
// skills.js
// Skills grouped by category.
//
// - The About page shows every skill in every category.
// - The Home page shows only skills with featured: true.
// - "level" is optional: a short description such as "Learning" or
//   "Comfortable". Remove it from a skill if you prefer not to show one.
//
// PLACEHOLDER CONTENT: replace with your own skills (task T083).
// ============================================================================

export const skillCategories = [
  {
    category: "Web Development",
    skills: [
      { name: "HTML", featured: true, level: "Comfortable" },
      { name: "CSS", featured: true, level: "Comfortable" },
      { name: "JavaScript", featured: true, level: "Learning" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", featured: true, level: "Learning" },
      { name: "GitHub", featured: false },
      { name: "VS Code", featured: false },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Communication", featured: false },
      { name: "Teamwork", featured: false },
      { name: "Problem solving", featured: false },
    ],
  },
    {
    category: "Development Practices",
    skills: [
      { name: "GitHub Spec Kit (Spec-Driven Development)", featured: true, level: "Learning" },
    ],
  },
  {
    category: "AI Tools",
    skills: [
      { name: "Claude (code writing)", featured: true },
      { name: "ChatGPT (idea development)", featured: false },
      { name: "GitHub Copilot (GitHub and VS Code issues)", featured: false },
      { name: "Gemini (general tasks)", featured: false },
    ],
  },
];