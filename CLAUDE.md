# CLAUDE.md

## Project Overview
Personal/professional portfolio built with React. Goal: showcase projects, skills, and experience to potential employers or clients. Prioritize performance, accessibility, and visual polish.

## Tech Stack
- **Framework:** React 18+ (Vite)
- **Styling:** Tailwind CSS + CSS Modules for component-scoped styles
- **Routing:** React Router v6
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** Vercel (or Netlify)

> Update this section to reflect your actual stack if it differs.

## Project Structure
```
src/
├── assets/          # Images, fonts, static files
├── components/      # Reusable UI components (Button, Card, Tag, etc.)
├── sections/        # Page sections (Hero, About, Projects, Contact)
├── hooks/           # Custom React hooks
├── data/            # Static content (projects.js, skills.js, etc.)
├── styles/          # Global CSS, design tokens
└── App.jsx          # Root component and routing
```

## Key Commands
```bash
npm run dev          # Start dev server (localhost:5173)
npm run build        # Production build
npm run preview      # Preview production build locally
npm run lint         # ESLint check
```

## Content Data
All portfolio content lives in `src/data/`. When adding or updating projects, skills, or experience, edit those files — do not hardcode content inside components.

- `src/data/projects.js` — project list with title, description, stack, links, image
- `src/data/skills.js` — grouped skill sets
- `src/data/experience.js` — work history / timeline entries

## Code Conventions

### Components
- One component per file; filename matches component name (PascalCase)
- Named exports only — no default exports except `App.jsx`
- Props must be destructured at the function signature level
- Use `PropTypes` or TypeScript interfaces for all component props

### Styling
- Use Tailwind utility classes for layout and spacing
- Use CSS Modules (`Component.module.css`) for complex or animated styles
- Never use inline `style={{}}` except for dynamic values (e.g. scroll-driven transforms)
- Respect `prefers-reduced-motion` in all animations

### State & Hooks
- Prefer `useState` + `useEffect` for local state; avoid global state unless clearly needed
- Extract reusable logic into custom hooks in `src/hooks/`
- Do not fetch data at component render time — portfolio is static; data comes from `src/data/`

### Accessibility
- Every interactive element must be keyboard-navigable and have a visible focus ring
- Images require descriptive `alt` text; decorative images use `alt=""`
- Use semantic HTML: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Color contrast must meet WCAG AA minimum (4.5:1 for body text)

## Sections & Routing
| Route | Section | Notes |
|-------|---------|-------|
| `/` | Hero + About + Projects + Contact | Single-page scroll layout |
| `/projects/:slug` | Project detail page | Optional; only add if projects need deep pages |

Keep it single-page unless a project detail page is explicitly requested.

## Performance Rules
- Lazy-load images using `loading="lazy"` or a library like `react-intersection-observer`
- Code-split project detail pages if they exist (`React.lazy` + `Suspense`)
- Keep bundle size lean — avoid heavy libraries if a lightweight alternative exists
- Target Lighthouse score ≥ 90 across all categories

## Design Tokens
Define and use CSS custom properties for all colors, spacing, and typography. Do not use hardcoded hex values in components — reference tokens instead.

```css
/* Example — actual values live in src/styles/tokens.css */
--color-primary: #your-brand-color;
--color-bg: #your-background;
--color-text: #your-text-color;
--font-display: 'Your Display Font', sans-serif;
--font-body: 'Your Body Font', sans-serif;
```

## What to Avoid
- No CSS-in-JS libraries (styled-components, Emotion) — use Tailwind + CSS Modules
- No unnecessary dependencies — keep `package.json` lean
- No lorem ipsum in the final build — all placeholder content must be replaced
- No `console.log` statements in committed code
- Do not modify `index.html` directly for content — use React components

## Contact Form
If a contact form is present, it submits to a third-party service (Formspree, EmailJS, or Resend). There is no backend. Do not add server-side logic.

## Deployment Notes
- Environment variables (API keys for contact form, etc.) go in `.env.local` — never committed
- `.env.example` documents all required env vars without values
- Production deploys trigger automatically on push to `main`
