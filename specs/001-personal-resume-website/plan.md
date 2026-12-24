# Implementation Plan: Personal Resume and Developer Portfolio Website

**Branch:** `001-personal-resume-website`  
**Specification:** `spec.md`  
**Status:** Approved

## 1. Technical Context

### Project Type

Static multi-page personal portfolio website.

### Languages

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)

### Runtime

Modern web browsers.

### Development Environment

- Visual Studio Code
- Git
- GitHub
- VS Code Live Server extension

### Hosting

GitHub Pages.

### Dependencies

No frontend frameworks or build tools will be required for the initial implementation.

### Browser Storage

The browser's `localStorage` will store manually selected theme preferences.

## 2. Architecture

The project will use a modular static website architecture.

Each major website section will have its own HTML page. Shared styling, JavaScript functionality, and centralized content modules will be maintained separately.

### Architecture Responsibilities

### HTML

- Defines the structure of each page.
- Provides semantic content containers.
- Loads the required CSS and JavaScript modules.

### CSS

- Controls visual presentation.
- Defines reusable styles and design variables.
- Implements light and dark themes.
- Handles responsive layouts.

### JavaScript

- Controls interactive behavior.
- Manages navigation and theme switching.
- Loads and renders centralized portfolio content.
- Handles reusable interface components.

### Content Modules

- Store personal information and portfolio data.
- Separate content from page presentation.
- Provide reusable data for different pages.

### Decision: Project detail pages

**Chosen:** One reusable `project.html` that renders a project selected by `?id=`.
**Alternatives considered:** (1) One HTML file per project: simple URLs, but
duplicated structure that drifts apart. (2) Hash-based routing or a framework:
more powerful, but unnecessary complexity for this project.
**Why:** It keeps content in `projects.js` (Constitution III), avoids
duplication (Constitution I), and works on GitHub Pages as a static site.

## 3. Project Folder Structure

```text
resume-site/
│
├── index.html
├── about.html
├── projects.html
├── contact.html
│
├── project.html.
│
├── assets/
│   ├── images/
│   │   └── projects/
│   └── documents/
│       └── resume-placeholder.pdf
│
├── content/
│   ├── profile.js
│   ├── education.js
│   ├── skills.js
│   ├── projects.js
│   └── experiences.js
│
├── styles/
│   ├── global.css
│   ├── components.css
│   ├── pages.css
│   └── responsive.css
│
├── scripts/
│   ├── main.js
│   ├── navigation.js
│   ├── theme.js
│   ├── components.js
│   └── pages/
│       ├── home.js
│       ├── about.js
│       ├── projects.js
│       └── contact.js
│
├── specs/
│   └── 001-personal-resume-website/
│       ├── spec.md
│       └── plan.md
│       └── task.md
├── .specify/
├── .gitignore
└── README.md
```

The project structure may be adjusted when implementation reveals a practical need. Changes must preserve the project's constitution and separation of responsibilities.

## 4. Content Architecture

Centralized JavaScript modules will store the website's content.

### profile.js

Stores:

- Name
- Professional introduction
- Biography
- Profile image path
- Email address
- GitHub URL
- LinkedIn URL
- Interests

### education.js

Stores:

- Institution
- Program or degree
- Academic period
- Relevant educational details

### skills.js

Stores:

- Skill categories
- Skill names
- Optional proficiency descriptions
- featured flag per skill

### projects.js

Stores:

- Project title
- Description
- Project category
- Technologies
- Thumbnail
- Screenshots
- Features
- Challenges
- Repository URL
- Live demonstration URL
- Detail page URL
- a unique id. Remove “Detail page URL” (derived from id)

### experiences.js

Stores:

- Achievements
- Experiences
- Organization or institution
- Dates
- Descriptions

The content modules will export structured JavaScript data that can be imported by page-specific scripts.

## 5. Shared Interface Architecture

Common interface elements will be implemented as reusable JavaScript functions.

### Navigation

The navigation component will:

- Display consistent navigation across pages.
- Highlight the current page when appropriate.
- Provide responsive mobile navigation.
- Support keyboard interaction.
- Expose accessible expanded and collapsed states.

### Footer

The footer component will:

- Display relevant professional links.
- Provide consistent information across pages.
- Maintain a consistent layout.
- Built after the content modules exist, since its links come from profile.js.

### Theme System

The theme module will:

1. Detect the system color preference on the first visit.
2. Apply the selected initial theme.
3. Allow manual theme switching.
4. Save manual choices in localStorage.
5. Restore saved preferences on subsequent visits.

CSS custom properties will define the colors used throughout the website.

## 6. Page Implementation Strategy

### Home Page

- Render the hero section.
- Display profile information.
- Show selected skills.
- Display featured projects.
- Provide contact and resume actions.

### About Page

- Render the biography.
- Display education.
- Display achievements and experiences.
- complete categorized skills list; interests.

### Projects Page

- A single project.html reads ?id= from the URL, renders the matching project, sets the page title, and shows a friendly message if the project isn’t found.

### Project Detail Pages

- Display project-specific information.
- Render screenshots and technology tags.
- Provide repository and live demo links when available.

### Contact Page

- Display the professional email address.
- Provide GitHub and LinkedIn links.
- Provide other relevant professional links.

## 7. Styling Strategy

CSS will be separated by responsibility.
Base styles target the smallest screen.
Responsive.css uses min-width media queries to enhance larger screens.
Phase 7 is verification.

### global.css

- CSS custom properties.
- Color variables.
- Typography.
- Reset and base styles.
- General layout rules.

### components.css

- Navigation.
- Buttons.
- Cards.
- Badges or technology tags.
- Footer.
- Reusable interface elements.

### pages.css

- Hero section.
- About layout.
- Skills section.
- Project gallery.
- Project detail layout.
- Contact layout.

### responsive.css

- Mobile layouts.
- Tablet layouts.
- Responsive navigation.
- Responsive typography.
- Image and grid adjustments.

Use mobile-first CSS where practical.

## 8. Implementation Phases

### Phase 1: Project Foundation

- Establish the project directory structure.
- Create the initial HTML pages.
- Create CSS and JavaScript modules.
- Configure Git and the GitHub repository.
- Verify the local development environment.
- Add Git setup and the initial commit to Phase 1.

### Phase 2: Design System and Shared Components

- Define colors and typography.
- Implement CSS variables.
- Create reusable buttons and cards.
- Implement the navigation component.
- Implement the footer.

### Phase 3: Theme and Navigation Functionality

- Implement system theme detection.
- Implement manual theme switching.
- Save and restore theme preferences.
- Implement the responsive mobile menu.
- Verify keyboard accessibility.

### Phase 4: Centralized Content

- Create profile data.
- Create education data.
- Create skills data.
- Create projects data.
- Create experiences data.
- Verify content imports and data rendering.

### Phase 5: Main Website Pages

- Implement the homepage.
- Implement the About page.
- Implement the Projects page.
- Implement the Contact page.

### Phase 6: Individual Project Pages

- Create reusable project detail rendering where practical.
- Implement individual project pages.
- Add screenshots and technology information.
- Verify repository and live demo links.

### Phase 7: Responsive Design and Accessibility

- Refine desktop layouts.
- Refine tablet layouts.
- Refine mobile layouts.
- Verify keyboard navigation.
- Check image alternative text.
- Check color contrast and visible focus states.

### Phase 8: Resume and Final Content

- Add the actual profile photo.
- Add the PDF resume.
- Replace placeholder content.
- Verify all professional links.

### Phase 9: Testing and Deployment

- Test all pages and navigation links.
- Test theme switching and persistence.
- Test responsive layouts.
- Test project detail URLs.
- Test the resume download.
- Verify GitHub Pages deployment.
- Review the deployed website against the specification.

## 9. Testing Strategy

### Functional Testing

Verify:

- Main navigation links.
- Mobile menu behavior.
- Theme toggle.
- Theme persistence.
- Project cards and detail links.
- Email and professional links.
- Resume download.

### Content Testing

Verify:

- Centralized content imports.
- Correct profile information.
- Correct education and skills.
- Correct project information.
- Correct image paths.

### Responsive Testing

Test:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Accessibility Testing

Verify:

- Semantic HTML.
- Keyboard accessibility.
- Visible focus indicators.
- Image alternative text.
- Accessible navigation state.
- Light and dark theme contrast.

### Deployment Testing

Verify:

- GitHub Pages deployment.
- Correct asset paths.
- Working navigation from the deployed repository URL.
- Direct access to individual project pages.

## 10. Deployment Strategy

The website will be hosted using GitHub Pages.

Deployment will follow these steps:

1. Create or select a GitHub repository.
2. Push the completed project using Git.
3. Configure GitHub Pages to use the appropriate deployment branch or publishing source.
4. Wait for deployment to complete.
5. Open the published website.
6. Verify all pages, scripts, stylesheets, images, and document links.

All internal links and asset paths must be compatible with the GitHub Pages repository URL.

## 11. Technical Risks and Mitigations

| Risk | Mitigation |
| --- | --- |
| Incorrect asset paths after deployment | Test using the actual GitHub Pages URL |
| JavaScript module loading errors | Use Live Server during local development |
| Theme flash during initial loading | Apply the theme before displaying the main page content |
| Duplicate shared interface code | Use reusable JavaScript component functions |
| Inconsistent content across pages | Use centralized content modules |
| Mobile navigation usability issues | Test keyboard and touch interaction |
| Missing or broken project links | Verify every published destination |

## 12. Constitution Compliance

The implementation must follow the project constitution.

- **Simplicity First:** Avoid unnecessary frameworks and dependencies.
- **Learning First:** Build features incrementally and understand their implementation.
- **Separation of Content and Presentation:** Keep content data separate from HTML and CSS.
- **Responsive and Mobile-First Design:** Support different screen sizes.
- **Accessibility by Default:** Include semantic markup and accessible interactions.
- **Small, Reviewable, and Testable Changes:** Implement and verify manageable changes.
- **Specifications Define What and Why:** Use the approved specification as the source of truth.

## 13. Completion Criteria

The technical plan is ready for task breakdown when:

1. The architecture is understood.
2. The folder structure is approved.
3. Technology choices are consistent with the specification.
4. Content and presentation responsibilities are defined.
5. Implementation phases are established.
6. Testing and deployment strategies are defined.
7. The plan complies with the project constitution.

---

**Next Stage:** Task Breakdown (`tasks.md`)
