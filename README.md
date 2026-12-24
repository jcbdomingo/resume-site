# Personal Resume and Developer Portfolio Website

A responsive personal resume and portfolio website built with HTML, CSS, and
vanilla JavaScript, following Spec-Driven Development.

**Status:** Live. Project detail pages will be added once projects are published.

**Live site:** https://jcbdomingo.github.io/resume-site/

## Features

- Pages: Home, About, Projects, Contact
- Light and dark themes (follows the system setting, remembers the visitor's choice)
- Responsive, mobile-first layout with a collapsible mobile menu
- Accessible: skip link, keyboard navigation, visible focus, reduced-motion support
- Downloadable PDF resume
- All content comes from data files, so pages update without touching the markup

## Technology

- HTML5, CSS3, vanilla JavaScript (ES modules)
- No frameworks or build tools
- Hosted on GitHub Pages

## Running locally

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Updating content

All personal content lives in the `content/` folder:

- `profile.js`: name, introduction, biography, interests, links, photo and resume paths
- `education.js`, `skills.js`, `experiences.js`: About page content
- `projects.js`: projects shown on Home and Projects
- `certificates.js`: certificates shown on Home

Edit a file, commit, and push to `main`. GitHub Pages republishes in about a minute.

## Project documents

- Constitution: `.specify/memory/constitution.md`
- Specification, plan, and tasks: `specs/001-personal-resume-website/`


## Built with

Planned and tracked with [GitHub Spec Kit](https://github.com/github/spec-kit) (spec-driven development). AI tools were used for coding help, ideation and troubleshooting.

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/jcbdomingo/resume-site?utm_source=readme&utm_medium=badge)
