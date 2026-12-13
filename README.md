# Priyen Parekh

[Portfolio](https://www.priyen.xyz) · [GitHub](https://github.com/Priyen-Parekh) · [LinkedIn](https://www.linkedin.com/in/priyen-parekh-smu)

My AI and machine learning portfolio brings together applied research, engineering projects and interactive experiments. It includes case studies for L3CV and FACET, an interactive data analysis workflow, model evaluation tools, a searchable FAQ and a résumé.

## Local development

Use Node.js 24 with npm. The app needs no environment variables, private datasets, accounts or paid APIs.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site uses Next.js App Router, React, TypeScript and locally hosted fonts.

## Production build and checks

```sh
npm run lint
npm run check
npm run build
npm run preview
```

The production preview serves the static export at [localhost:4173](http://127.0.0.1:4173/). On a host with Chrome, run `npm run audit:home` in a second terminal to generate a Lighthouse report.

After building, install the test browser and run the Playwright suite. It checks routes, responsive layouts, accessibility, navigation, downloads and interactive tools.

```sh
npx playwright install chromium
npm test
```

## Structure

| Directory | Purpose |
| --- | --- |
| `app/` | Pages, route layouts, styles, sitemap and robots file |
| `components/` | Shared navigation, galleries, diagrams, filters and experiments |
| `content/` | Profile, projects, research, skills, credentials, lab data and FAQ |
| `lib/` | Search and sharing metadata |
| `public/` | Portrait, résumé, certificates, article artwork and brand assets |
| `scripts/` | Optional asset and document regeneration |
| `tests/` | Playwright and axe checks |

## Updating the site

Update project entries in `content/projects.ts` and their illustrations in `components/ProjectArt.tsx`. The first three projects appear on the homepage. Keep research status, results, citations and sources together in `content/research.ts`.

The homepage uses the original portrait with a responsive CSS outline. Regenerate it with `npm run frame` for the existing image only. A different portrait needs its own framing. The site includes the final assets, so build and deployment require no image processing.

To regenerate document previews, install ReportLab, pypdfium2 and Pillow in a Python 3 virtual environment, then run `npm run previews`. For résumé changes, edit `scripts/resume.py`, run `npm run resume` and check the resulting PDF before committing it.

## Hosting

The static build produces `out/`. Serve that directory at the domain root with its nested index files and Next.js assets intact. The Vercel configuration selects a static build with `npm ci`, `npm run build` and the `out` directory. Each page has a canonical URL and a shareable address.
