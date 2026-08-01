# Genaro Delgado — Professional Portfolio

A bilingual professional portfolio for Genaro Delgado, an Information Technology student working full-time at Tata Consultancy Services and focused on AI, Python, machine learning and backend systems.

The site presents professional experience, education, technical capabilities and two academic case studies. English is the default language and visitors can switch to a complete Spanish version.

## Technology

- Next.js 16 with App Router
- React 19 and TypeScript
- Tailwind CSS 4 for the styling pipeline
- Vinext/Vite for the local and deployment-compatible build
- Native CSS for the visual system, responsive layout and motion preferences

No backend or third-party form service is required. Contact buttons copy the public email address to the clipboard, while the visible address keeps a standard `mailto:` link.

## Getting started

Requirements:

- Node.js 22.13 or newer
- npm

Install and run locally:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # Start the local development server
npm run lint       # Run ESLint
npm run typecheck  # Run the TypeScript compiler without emitting files
npm run build      # Create the production build
npm run start      # Run the built application
npm run check      # Run lint, typecheck and build in sequence
```

## Structure

```text
app/
  globals.css      Global design system and responsive styles
  layout.tsx       Fonts, SEO and social metadata
  page.tsx         Bilingual content, components and interactions
  robots.ts        Search crawler policy
  sitemap.ts       Sitemap generation
public/
  favicon.png      Personal GD favicon
  og.png           Social sharing image
  network-topology.png
  Genaro-Delgado-CV.pdf
```

## Updating content

The English and Spanish copy lives in the `copy` object at the top of `app/page.tsx`. Keep the `en` and `es` objects aligned when changing sections. External profile and repository URLs are grouped in the `links` object in the same file.

Replace `public/Genaro-Delgado-CV.pdf` to update the downloadable résumé while keeping the filename stable.

## Production build

```bash
npm run check
```

The generated site is compatible with the bundled Cloudflare deployment setup. It can also be adapted for Vercel when publication is authorized. Set `NEXT_PUBLIC_SITE_URL` to the final canonical URL before deployment so Open Graph, sitemap and robots metadata use the production domain.

## Deployment

Publication is intentionally deferred. Before deploying:

1. Confirm the final domain and set `NEXT_PUBLIC_SITE_URL`.
2. Run `npm run check`.
3. Deploy the stable `main` branch.
4. Verify the public URL, social preview, CV download and external links.

## Privacy

The public-facing site contains Genaro's email, LinkedIn and GitHub. It deliberately excludes his telephone number and contains no secrets or credentials.
