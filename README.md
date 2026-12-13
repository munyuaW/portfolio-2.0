# Version 2 Portfolio

A responsive, data-driven developer portfolio built with React, TypeScript, Vite, and Tailwind CSS. It presents profile information, skills, selected projects, work experience, education, and contact options in a single-page layout.

The project is also designed to be adapted as a portfolio template: most of the personal content lives in typed data files, separate from the UI components.

![Portfolio preview](public/porfolio-preview.webp)

## Features

- Responsive single-page layout with About, Skills, Projects, Experience, Resume, and Contact sections
- Light and dark themes, with the selected theme saved in the browser
- Project cards with category and technology filters, featured projects, and a project-details dialog
- Data-driven profile, skills, project, experience, education, and social-link content
- Contact form integration through Formspree
- Resume and profile/project images served from `public/`
- TypeScript strict mode, ESLint, and a production build command

## Technology & resources

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![npm](https://img.shields.io/badge/npm-package_manager-CB3837?logo=npm&logoColor=white)](https://www.npmjs.com/)
[![ESLint](https://img.shields.io/badge/ESLint-linting-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)
[![Lucide](https://img.shields.io/badge/Lucide-icons-F56565?logo=lucide&logoColor=white)](https://lucide.dev/)
[![React Icons](https://img.shields.io/badge/React_Icons-icons-E91E63)](https://react-icons.github.io/react-icons/)
[![Formspree](https://img.shields.io/badge/Formspree-contact_forms-E5122E?logo=formspree&logoColor=white)](https://formspree.io/)

## Getting started

### Prerequisites

- Node.js version supported by Vite 8
- npm

### Install and run locally

```bash
git clone https://github.com/munyuaW/portfolio-2.0.git        
cd portfolio-2.0
npm install
npm run dev
```

Open the local URL printed by Vite (the development server is configured to use port `3000`).

### Available scripts

| Command           | Description                                                     |
| ----------------- | --------------------------------------------------------------- |
| `npm run dev`     | Start the Vite development server                               |
| `npm run build`   | Type-check the project and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally                            |
| `npm run lint`    | Run ESLint                                                      |

## Customize the portfolio

### 1. Update your content

Edit the typed data modules in `src/data/`:

| File                 | Content                                                                          |
| -------------------- | -------------------------------------------------------------------------------- |
| `profile.ts`         | Name, role, biography, location, contact details, resume path, and profile image |
| `skills.ts`          | Skill categories and skills                                                      |
| `projects.ts`        | Project descriptions, status, technologies, links, images, and featured state    |
| `experience.ts`      | Work experience                                                                  |
| `education.ts`       | Education and certifications                                                     |
| `socials.ts`         | Social profile links and icons                                                   |
| `navigationItems.ts` | Page-section navigation                                                          |

The corresponding TypeScript interfaces are in `src/types/`. When adding a project, use one of the `ProjectCategory` values defined there and provide a unique `id`.

The contact section also displays an email address directly in `src/sections/Contact.tsx`; update it there to match the email in `profile.ts`.

### 2. Replace images and resume

Place your files in `public/` and update the paths in the data modules. The current content uses:

- `public/profile/` for profile images
- `public/projects/` for project thumbnails
- `public/resume.pdf` for the downloadable resume

Use descriptive image alt text when adding project images.

### 3. Configure the contact form

The contact form submits directly to a Formspree endpoint. Create a form with your Formspree account, then set the endpoint in a local `.env.local` file:

```dotenv
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
```

Use the supplied `.env.example` as a reference. Vite exposes variables prefixed with `VITE_` to browser code, so only put the public form endpoint there—never put private API keys or secrets in a `VITE_` variable. Configure the same variable in your deployment provider before building.

### 4. Adjust the design

- Update global colors, fonts, and Tailwind theme tokens in `src/styles/index.css`.
- Update section content and layout in `src/sections/`.
- Reuse or adjust shared components in `src/components/`.
- Update the page title and SEO/Open Graph metadata in `index.html`.

## Project structure

```text
public/            Static images, favicon, and resume
src/
  components/      Shared layout, project, and UI components
  data/            Typed portfolio content
  hooks/           Theme and scroll behavior
  layouts/          Main page layout
  sections/         Portfolio page sections
  styles/           Global styles and theme tokens
  types/            TypeScript data models
index.html          Document metadata and app entry point
```

## Production build and deployment

Run `npm run build` to type-check the app and generate the static site in `dist/`. Deploy the contents of `dist/` to a static hosting provider such as Netlify, Vercel, or GitHub Pages. Set `VITE_FORMSPREE_ENDPOINT` in the provider's build environment if you want the contact form to work on the deployed site.

If you host the site under a URL subpath rather than at the domain root, configure Vite's `base` path and ensure public asset URLs resolve from that subpath.

## Contributing

For personal use, fork the repository and adapt the data and assets for your portfolio. For code changes, run `npm run lint` and `npm run build` before opening a pull request.

For a codebase-specific learning reference, see the [TypeScript and React + TypeScript guide](./TYPESCRIPT_GUIDE.md).

## Inspiration & Acknowledgments

This portfolio project was inspired by the article
[Developer Portfolio with React, Vite & Tailwind: Stand Out](https://www.gdm-pixel.com/en/articles/tutorials/developer-portfolio-react-vite-tailwind-stand-out/)
by [GDM-Pixel](https://www.gdm-pixel.com/).

The article influenced the project's technical direction and approach
to component-based architecture, reusable UI, data separation,
responsive design, dark mode, accessibility, and performance.

This is an independently developed portfolio, adapted to reflect
my personal background, learning journey, skills, and projects.
