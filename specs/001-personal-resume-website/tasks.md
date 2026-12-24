# Implementation Tasks: Personal Resume and Developer Portfolio Website

**Feature:** `001-personal-resume-website`  
**Specification:** `spec.md`  
**Implementation Plan:** `plan.md`  
**Status:** Ready for Implementation

- **A13 Project data fields:** `projects.js` entries also include `featured`,
  a short `summary` for cards, and `lessonsLearned` (spec §4.4; T040, T049).

- **A12 Theme switch:** The theme control (T023) is a sliding switch
  (`role="switch"`, `aria-checked`) instead of an icon button.

- **A10 Theme init script:** `scripts/theme-init.js` is added. It is a small
  non-module script loaded in the `xhead>` of every page, above the stylesheets.
  It detects the system preference, restores a saved choice, and sets
  `data-theme` before the first paint (T022, T025, T026). `theme.js` (module)
  handles the toggle, saving, and system-change updates (T023, T024).

## Amendments (2026-11-04)

Approved after the pre-implementation review. Where an amendment conflicts with
the original task text below, the amendment wins.

- **A1 Git first:** Git is set up and the documents are committed before any
  implementation (new T000). Commit after every task group.
- **A2 Mobile-first and accessibility throughout:** Every UI task is built
  mobile-first (base CSS targets the smallest screen; `min-width` queries enhance
  it) and includes semantic HTML, alt text, visible focus styles, and a keyboard
  check. Phase 8 is a refinement and verification pass, not the first time
  these are addressed.
- **A3 Single project detail page:** Projects open at `project.html?id=<id>`.
  There are no per-project HTML files. Each project in `projects.js` has a unique
  `id`.
- **A4 Skills on About page:** The About page shows the complete categorized
  skills list. The Home page shows only skills marked `featured`.
- **A5 Footer:** A shared footer component is implemented after the content modules exist.
- **A6 Interactions:** Smooth scrolling, hover effects, theme transitions,
  entrance animations, and hero decoration are explicit tasks, all respecting
  reduced-motion preferences.
- **A7 Interests:** `profile.js` includes an `interests` field, shown on the About page.
- **A8 Housekeeping:** The file is named `tasks.md`; the plan status is Approved.

## Task Organization

- Tasks are grouped by implementation phase.
- Tasks should be completed in order unless explicitly marked as parallelizable.
- Each task should be verified before proceeding.
- Avoid implementing features that have not been defined in the approved specification.

## Phase 1: Project Foundation

- [x] T000 Verify or initialize the Git repository (default branch main), save spec.md, plan.md, and tasks.md in specs/001-personal-resume-website/, make an initial commit of the constitution, specification, plan, and tasks, then create the 001-personal-resume-website branch for implementation.
- [x] T001 Create index.html, about.html, projects.html, contact.html, and project.html.
- [x] T002 Create the initial project asset directories for images, project screenshots, and documents.
- [x] T003 Create the `content/` directory for centralized JavaScript data.
- [x] T004 Create the `styles/` directory and its four CSS files.
- [x] T005 Create the `scripts/` directory and its shared JavaScript files.
- [x] T006 Create Create scripts/pages/ with home.js, about.js, projects.js, contact.js, and project.js.
- [x] T007 Create the initialx`.gitignore` file.
- [x] T008 Create the initial `README.md`.
- [x] T009 Configure the HTML files to load the appropriate CSS and JavaScript modules.
- [x] T010 Run the website locally using VS Code Live Server and verify that the initial pages load.

## Phase 2: Design System and Shared Components

- [x] T011 Define the initial color palette using CSS custom properties.
- [x] T012 Define typography, spacing, container widths, and base layout styles in `global.css`.
- [x] T013 Implement reusable button styles in `components.css`.
- [x] T014 Implement reusable card and technology-tag styles.
- [x] T015 Establish shared page layout and footer styling.
- [x] T016 Create the shared navigation structure.
- [x] T017 Verify that the design system is consistent across all initial pages.
- [x] T017A Add smooth scrolling (only when reduced motion is not requested) and gentle hover and focus transitions for links, buttons, and cards.

## Phase 3: Navigation and Theme Functionality

- [x] T018 Implement the shared navigation component in `navigation.js`.
- [x] T019 Implement desktop navigation behavior.
- [x] T020 Implement the collapsible mobile navigation menu.
- [x] T021 Add keyboard interaction and accessible navigation states.
- [x] T022 Implement system color preference detection in `theme.js`.
- [x] T023 Implement manual light and dark theme switching.
- [x] T023A Add a subtle theme-change transition that respects reduced-motion preferences.
- [x] T024 Save manually selected theme preferences using `localStorage`.
- [x] T025 Restore saved theme preferences when the website is reopened.
- [x] T026 Prevent unnecessary theme flashing during initial page loading.
- [x] T027 Test navigation and theme functionality across all main pages.

## Phase 4: Centralized Content Modules

- [x] T028 Create profile.js with structured profile information, including an interests list.
- [x] T029 Create `education.js` with educational background data.
- [x] T030 Create skills.js with categorized skills; each skill has a featured flag.
- [x] T031 Create projects.js; each project has a unique, URL-safe id. The detail URL is derived as project.html?id=<'id>.
- [x] T032 Create `experiences.js` with achievements and experience data.
- [x] T033 Verify that all content modules export valid JavaScript data.
- [x] T034 Verify that page scripts can successfully import centralized content.
- [x] T034A Implement the shared footer component in components.js, rendering professional links from profile.js.

## Phase 5: Main Website Pages

### Homepage

- [x] T035 Create the homepage semantic HTML structure.
- [x] T036 Implement the hero section with profile image, name, introduction, and CTA buttons.
- [x] T036A Add subtle developer-themed decorative elements to the hero (CSS or inline SVG), hidden from assistive technology, that do not overpower the introduction.
- [x] T037 Connect profile information from `profile.js` to the homepage.
- [x] T038 Implement the short About Me section.
- [x] T039 Render the skills marked featured on the homepage.
- [x] T040 Render featured projects using centralized project data.
- [x] T041 Implement the contact preview section.
- [x] T042 Implement homepage-specific interactions and styling.
- [x] T042A Add minimal CSS-based entrance animations to the homepage that respect reduced-motion preferences.
- [x] T042B Add a Certificates section to the homepage, rendered from `content/certificates.js`; each certificate opens its e-certificate file in a new tab.

### About Page

- [x] T043 Create the About page semantic HTML structure.
- [x] T044 Render the detailed biography from centralized profile data.
- [x] T044A Render personal and professional interests from profile.js on the About page.
- [x] T045 Render educational background from `education.js`.
- [x] T046 Render achievements and experiences from `experiences.js`.
- [x] T046A Render the complete categorized skills list from skills.js on the About page.
- [x] T047 Implement About page-specific styling.

### Projects Page

- [x] T048 Create the Projects page semantic HTML structure.
- [x] T049 Implement the featured projects presentation.
- [x] T050 Implement the additional project gallery.
- [x] T051 Render project cards from centralized project data.
- [x] T052 Link each project card to project.html?id=<'id>.
- [x] T053 Implement Projects page-specific styling.

### Contact Page

- [x] T054 Create the Contact page semantic HTML structure.
- [x] T055 Display the professional email address.
- [x] T056 Implement the clickable `mailto:` link.
- [x] T057 Display GitHub, LinkedIn, and other professional links.
- [x] T058 Implement Contact page-specific styling.

## Phase 6: Individual Project Detail Pages

- [ ] T059 Define the reusable project detail layout in project.html.
- [ ] T060 Implement scripts/pages/project.js: read id from the query string, find the project in projects.js, render it, and update the page title.
- [ ] T060A Show a friendly "Project not found" message with a link back to Projects when the id is missing or invalid.
- [ ] T061 Add the first project entries to projects.js so project.html can render them. No per-project HTML files.
- [ ] T062 Display project overview and purpose.
- [ ] T063 Display project screenshots and visual demonstrations.
- [ ] T064 Display key features and technologies used.
- [ ] T065 Display development challenges and lessons learned.
- [ ] T066 Add GitHub repository and live demo links where available.
- [ ] T067 Verify each published project opens at project.html?id=<'id>.

## Phase 7: Resume and Personal Assets

- [x] T068 Add a placeholder profile image.
- [x] T069 Add a placeholder PDF resume.
- [x] T070 Implement the Download Resume action.
- [x] T071 Verify that the PDF file downloads or opens correctly.
- [x] T072 Verify that profile images and document paths work locally.

## Phase 8: Responsive Design and Accessibility

- [x] T073 Review the mobile-first base styles and consolidate tablet/desktop enhancements in responsive.css using min-width queries.
- [x] T074 Verify and refine the desktop, laptop, tablet, and mobile layouts, plus navigation and touch behavior.
- [x] T075 Verify and refine the desktop, laptop, tablet, and mobile layouts, plus navigation and touch behavior.
- [x] T076 Verify and refine the desktop, laptop, tablet, and mobile layouts, plus navigation and touch behavior.
- [x] T077 Verify and refine the desktop, laptop, tablet, and mobile layouts, plus navigation and touch behavior.
- [x] T078 Final verification of alt text, keyboard access and focus, contrast, and reduced motion. Fix anything missed earlier.
- [x] T079 Final verification of alt text, keyboard access and focus, contrast, and reduced motion. Fix anything missed earlier.
- [x] T080 Final verification of alt text, keyboard access and focus, contrast, and reduced motion. Fix anything missed earlier.
- [x] T081 Final verification of alt text, keyboard access and focus, contrast, and reduced motion. Fix anything missed earlier.

## Phase 9: Final Content and Quality Assurance

- [x] T082 Replace placeholder profile information with approved personal content.
- [x] T083 Replace placeholder education, skills, and experience information.
- [ ] T084 Add actual project descriptions and screenshots.
- [x] T085 Add the actual profile photo.
- [x] T086 Replace the placeholder resume with the final PDF.
- [x] T087 Verify all professional links and contact information.
- [x] T088 Check all pages for broken links and missing assets.
- [x] T089 Check browser console for JavaScript errors.
- [x] T090 Verify all functional requirements against `spec.md`.

## Phase 10: GitHub and Deployment

- [x] T091 Verify the repository is clean, the history is meaningful, and the feature branch is merged to main before deployment.
- [x] T092 Create and configure the GitHub repository.
- [x] T093 Commit the completed implementation using meaningful commit messages.
- [x] T094 Configure GitHub Pages deployment.
- [x] T095 Verify asset and navigation paths on the deployed website.
- [ ] T096 Test direct access to project.html?id=... URLs on the deployed site.
- [x] T097 Verify the resume download on the deployed website.
- [ ] T098 Perform a final review against the approved specification and constitution.
- [ ] T099 Update `README.md` with project information and the deployed website URL.

## Completion Criteria

The feature is complete when:

1. All required tasks have been completed or explicitly deferred with justification.
2. All functional requirements are verified.
3. All main website pages work correctly.
4. The theme and navigation systems work across pages.
5. Centralized content is successfully rendered.
6. Project detail pages are accessible.
7. The resume download works.
8. The website is responsive and accessible.
9. GitHub Pages deployment succeeds.
10. The finished website satisfies the approved specification.

**Next Stage:** Implementation
