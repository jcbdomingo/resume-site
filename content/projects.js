// ============================================================================
// projects.js
// Your projects, shown on the Home page, the Projects page, and (one at a
// time) on project.html.
//
// PLACEHOLDER CONTENT: replace with your real projects (task T084).
//
// How it works:
// - "id" must be unique and use only lowercase letters, numbers, and hyphens.
//   A project opens at project.html?id=<its id>.
// - "featured: true" shows the project on the Home page and in the featured
//   section of the Projects page. Others appear in the additional gallery.
// - Use null for repositoryUrl or liveUrl if you do not have one.
// - Every image needs "alt" text that describes it for screen readers.
// - To add a project, copy one { ... }, block and edit it.
// ============================================================================

export const projects = [
  {
    id: "sample-project-one",
    title: "Sample Project One",
    summary: "One or two sentences that appear on the project card.",
    category: "Web Application",
    featured: true,
    technologies: ["HTML", "CSS", "JavaScript"],
    thumbnail: {
      src: "assets/images/projects/sample-project-one.svg",
      alt: "Preview of Sample Project One",
    },
    overview: "Replace this with a short description of what the project is.",
    purpose: "Replace this with the problem the project solves or why you built it.",
    screenshots: [
      {
        src: "assets/images/projects/sample-project-one.svg",
        alt: "Main screen of Sample Project One",
      },
    ],
    features: ["Replace with a key feature", "Replace with another key feature"],
    challenges: ["Replace with a problem you ran into while building it"],
    lessonsLearned: ["Replace with something you learned from this project"],
    repositoryUrl: "https://github.com/your-username/sample-project-one",
    liveUrl: null,
  },
  {
    id: "sample-project-two",
    title: "Sample Project Two",
    summary: "A second placeholder project, also featured on the Home page.",
    category: "Class Project",
    featured: true,
    technologies: ["HTML", "CSS"],
    thumbnail: {
      src: "assets/images/projects/sample-project-two.svg",
      alt: "Preview of Sample Project Two",
    },
    overview: "Replace this with a short description of what the project is.",
    purpose: "Replace this with the problem the project solves or why you built it.",
    screenshots: [
      {
        src: "assets/images/projects/sample-project-two.svg",
        alt: "Main screen of Sample Project Two",
      },
    ],
    features: ["Replace with a key feature"],
    challenges: ["Replace with a problem you ran into while building it"],
    lessonsLearned: ["Replace with something you learned from this project"],
    repositoryUrl: "https://github.com/your-username/sample-project-two",
    liveUrl: "https://example.com",
  },
  {
    id: "sample-project-three",
    title: "Sample Project Three",
    summary: "A placeholder that appears only in the additional projects gallery.",
    category: "Personal Project",
    featured: false,
    technologies: ["JavaScript"],
    thumbnail: {
      src: "assets/images/projects/sample-project-three.svg",
      alt: "Preview of Sample Project Three",
    },
    overview: "Replace this with a short description of what the project is.",
    purpose: "Replace this with the problem the project solves or why you built it.",
    screenshots: [
      {
        src: "assets/images/projects/sample-project-three.svg",
        alt: "Main screen of Sample Project Three",
      },
    ],
    features: ["Replace with a key feature"],
    challenges: ["Replace with a problem you ran into while building it"],
    lessonsLearned: ["Replace with something you learned from this project"],
    repositoryUrl: null,
    liveUrl: null,
  },
];