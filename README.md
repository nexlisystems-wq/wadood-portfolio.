# Wadood Rafique — Portfolio

A premium, dark, 3D-accented personal portfolio built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + React Three Fiber**.

Black / red / white color scheme, glassmorphism, custom cursor, scroll-triggered animations, an interactive 3D hero scene, and a fully editable content layer.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Editing content — the only file you need

Everything on the site — your bio, stats, services, skills, projects, clients, marketing results, testimonials, socials, and contact info — lives in **one file**:

```
src/data/portfolio.ts
```

No component ever needs to change. Examples:

**Add a new project:**
```ts
// inside the `projects` array in src/data/portfolio.ts
{
  id: "proj-07",
  name: "Your Client Site",
  slug: "your-client-site",
  screenshot: "/images/projects/your-screenshot.jpg",
  description: "One-line summary shown on the card.",
  longDescription: "Longer summary shown in the modal / case study.",
  category: "Web Development", // or "UI/UX Design" | "E-Commerce" | "SEO" | "Digital Marketing"
  technologies: ["Next.js", "Tailwind"],
  client: "Client Name",
  year: "2026",
  websiteUrl: "https://client-site.com",
  caseStudyUrl: "https://your-writeup.com",
  featured: true,
}
```

**Add a new client logo:**
```ts
{ id: "c13", name: "New Brand", industry: "Fashion", url: "https://newbrand.com" }
```

**Replace demo marketing numbers:** edit or duplicate an object in `marketingCaseStudies` and set `isDemo: false` once the numbers are real — the "Placeholder data" badge disappears automatically.

**Swap images:** drop files into `public/images/...` and point the relevant `screenshot` / `image` / `profileImage` field at the new path. Generated placeholder images already live there so the site renders cleanly out of the box.

## Project structure

```
src/
  data/portfolio.ts     ← single source of truth for all content
  types/portfolio.ts    ← TypeScript shapes for the data above
  components/           ← shared UI: navbar, modals, cursor, loader, cards
  sections/              ← one file per page section (Hero, About, Services, ...)
  App.tsx                ← composes all sections
public/
  images/                ← profile photo, project screenshots, testimonial photos
```

## Notes

- **3D hero**: built with `@react-three/fiber` + `@react-three/drei`, an animated wireframe icosahedron with a particle field and mouse-parallax camera rig. Automatically falls back to a static shape when `prefers-reduced-motion` is on.
- **Custom cursor**: desktop-only (`hover: hover` + `pointer: fine`), disabled automatically on touch devices and when reduced motion is requested.
- **Accessibility**: visible focus rings, skip-to-content link, `aria-*` labels on interactive elements, reduced-motion support throughout.
- **Forms**: the Hire Me modal and Contact form are wired with local state and a `submitted` success view — connect the `handleSubmit` functions in `HireMeModal.tsx` and `Contact.tsx` to your email service (Formspree, Resend, EmailJS, etc.) or a serverless function to actually receive submissions.
- **Deploying to Netlify**: connect the repo, set build command `npm run build` and publish directory `dist`.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Three.js · @react-three/fiber · @react-three/drei · lucide-react
