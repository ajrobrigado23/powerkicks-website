# Repository Guidelines

## Project overview

Powerkicks Taekwondo is the official website of a taekwondo school in Cavite, Philippines. The site presents the organization's identity, discipline, training programs, instructors, branches, schedules, gallery, testimonials, news, achievements, and contact information.

## Technology stack

- React 19, JavaScript (ES modules), and Vite 7.
- Tailwind CSS v4 with custom theme tokens.
- GSAP, ScrollTrigger, and `@gsap/react` for animation.
- Lenis for smooth scrolling and React Router for navigation.
- Lucide React for icons and ESLint for code quality.

## Project structure

- `src/App.jsx` defines routes and shared providers. `src/pages/` contains page components.
- `src/components/sections/` contains feature-specific JSX, data, and styles grouped by section.
- `src/components/layout/` houses navigation, headers, and footers.
- `src/components/ui/` and `src/components/animations/` contain reusable controls and animation components.
- `src/hooks/` contains custom React hooks. `src/data/` contains shared content, including navigation, news, and footer policy text.
- `src/index.css` defines global styles, breakpoints, and gutters. `src/styles/fonts.css` declares local fonts.
- `src/assets/` contains imported images and fonts. `public/` contains logos, videos, and other files served at fixed URLs. Vite builds into `dist/`.

## Design system

Maintain the modern, minimalist, editorial design with strong typography, visual hierarchy, consistent spacing, and purposeful animation. Preserve the Powerkicks identity and existing assets.

- Backgrounds: white (`#FFFFFF`), black (`#000000`), and warm off-white (`#EAE8DF`).
- Accents: yellow (`#FBC352`), dark red (`#A61B1B`), and existing red CTA color (`#B91C1C`).
- Use General Sans as the primary typeface and Humane where the established design uses it.
- Reuse `px-page-gutter` for horizontal alignment. Preserve page-specific gutter behavior and intentional edge-to-edge elements such as the footer wordmark.
- Prefer fluid `clamp()` values for responsive typography and spacing. Keep text readable and avoid fixed heights that clip content.

## Responsive design

Use the custom Tailwind breakpoints in `src/index.css`. These are minimum viewport widths.

| Breakpoint | Width |
| --- | ---: |
| `phone` | 501px |
| `tablet` | 900px |
| `desktop` | 1090px |

Check smaller phones (393px and 430px), larger phones (440px), iPad/tablet layouts, 1162px laptop width, and wide desktops when relevant. Preserve natural text wrapping and touch-friendly interactions. Account for mobile Safari's changing viewport height when working with scroll effects.

## Coding standards and component reuse

- Use functional React components, meaningful names, ES module imports, and the surrounding style (generally four-space indentation and double quotes).
- Use PascalCase for components (e.g. `HomeFooter.jsx`) and camelCase with a `use` prefix for hooks (e.g. `useHomepageLoader.js`).
- Prefer reusable components and Tailwind utilities. Separate reusable logic into hooks where appropriate. Avoid unnecessary dependencies and unrelated refactoring.
- Reuse `SlideUpText` for animated links and buttons, and `ScrollRevealText` for paragraph reveals. Maintain structured content in existing data files such as `coaches.js` and `locations.js`.

## Animation guidelines

- Use GSAP for complex animations, ScrollTrigger for scroll-linked effects, and CSS for simple transitions.
- Integrate with the existing Lenis provider. Animate stable elements and clean up tweens, triggers, observers, and listeners when components unmount.
- Respect `prefers-reduced-motion`. Preserve existing motion unless the task requires a change.
- The FAQ takeover uses native sticky positioning on phones and GSAP pinning on larger screens. Preserve stable FAQ and footer edges during accordion toggles.

## Performance guidelines

- Prefer optimized WebP images, lazy-load noncritical assets, and prioritize above-the-fold media.
- Maintain existing route-based code splitting. Minimize layout shifts and unnecessary rerenders, and consider Core Web Vitals.

## Accessibility guidelines

- Use semantic HTML, descriptive image alt text, and meaningful accessible names.
- Support keyboard navigation and visible focus indicators. Respect reduced-motion preferences.

## Development commands

Use Node.js 22.12 or later and run these commands from the repository root.

- `npm ci` installs locked dependencies.
- `npm run dev` starts Vite with hot reload. Open the URL printed in the terminal.
- `npm run lint` runs ESLint.
- `npm run build` generates the production build.
- `npm run preview` serves that build locally.

## Testing guidelines

No automated test suite or coverage threshold is configured. Run lint and build for code changes and exercise affected routes in the browser. For FAQ/footer changes, open and close answers with the footer partially visible, scroll both ways, and check reduced motion. Distinguish simulated viewport testing from testing on physical devices.

## Git workflow

- `main` contains production-ready code. `dev` is the integration branch.
- Use `feature/*` or `feat/*` for features, and `fix/*` for fixes. Target `dev` with feature PRs and `main` with release PRs from `dev`.
- Use Conventional Commits with a descriptive, imperative subject (e.g. `fix(footer): stabilize the mobile takeover`).
  - `feat` for functionality, `fix` for bugs, and `style` for visual refinements.
  - `refactor` for internal improvements, `perf` for performance, `docs` for documentation, and `chore` for maintenance.
- Get explicit permission before committing, pushing, or deploying.

## Agent workflow

When asked for a plan, propose the affected components and implementation steps, then wait for approval before editing. Preserve existing functionality and user-made changes. Keep edits within the requested scope.

## Before completing a task

Verify that requested functionality works and existing behavior is preserved. Follow the testing guidelines for code changes. Explain important changes and affected files, report the checks performed, and disclose unverified issues. Include tested viewport sizes and screenshots or recordings when helpful.

After every repository change, provide detailed WebStorm CLI commit commands (`git add`, `git commit` with subject and body, and `git push` using the current branch), along with a pull request title, base and compare branches, and description.
