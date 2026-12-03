# Abhijeet Singh — Personal Portfolio

A responsive personal portfolio focused on Python, applied AI, and backend engineering. All career facts, technologies, project claims, and project URLs come from the supplied Abhijeet Singh resume.

## Run locally

Requires Node.js 22 or newer. There are no dependencies to install.

```sh
npm run dev
```

Open **http://localhost:5173**. Choose a different port with `npm run dev -- --port 3000`. Refresh after editing source files.

```sh
npm run check
npm run build
npm run preview
```

The build copies only the website and public assets to `dist/`. The preview command serves that output. Stop the development server before starting preview on the same port. The included local server binds only to the loopback interface and does not expose the project source or configuration files.

## Deploy on Vercel

1. Put the contents of this **Portfolio** directory in a Git repository and push it to GitHub, GitLab, or Bitbucket.
2. In [Vercel](https://vercel.com/new), select **Add New → Project** and import that repository.
3. Use this directory as the **Root Directory**. Choose **Other** for the framework preset if prompted.
4. `vercel.json` sets the build command to **`npm run build`** and the output directory to **`dist`**. Select a supported Node.js version of 22 or newer (for example, 24.x).
5. Deploy. No environment variables, database, API keys, or server functions are required.

Alternatively, from this directory, run `npx vercel` for a preview deployment or `npx vercel --prod` for production, following the Vercel CLI prompts. Deployment requires your Vercel account. This project has been prepared for Vercel; creating the files does not publish a deployment.

Configuration follows Vercel's [build documentation](https://vercel.com/docs/builds/configure-a-build) and [project configuration documentation](https://vercel.com/docs/project-configuration).

## Files and customization

| File | Purpose |
| --- | --- |
| `index.html` | Searchable, accessible page content: introduction, projects, about, skills, experience, and contact |
| `styles.css` | Responsive layout, light/dark colors, illustrations, reduced-motion and print styles |
| `main.js` | Project detail data and progressive interactions |
| `assets/Abhijeet_Singh_Resume.pdf` | Original supplied resume, used for view and download links |
| `assets/favicon.svg` | Original monogram favicon |
| `assets/abhijeet-singh.jpg` | Supplied personal photo, displayed in the introduction and About section |
| `vercel.json` | Vercel build output and response headers |
| `scripts/build.mjs` | Dependency-free static build |
| `scripts/serve.mjs` | Local development and production preview server |
| `404.html` | Custom missing-page fallback |

Edit the visible project summaries in `index.html` and their expanded details in the `projects` object in `main.js`. Update resume links and the PDF together when replacing the resume. Colors and typography are defined at the top of `styles.css`.

The website displays the city and professional contact links. The downloadable PDF is the **unmodified original**, including the phone number and full address it contains. Replace that PDF with a public-facing version if you want different contact details in the downloadable file.

All assets are local. The website makes no analytics calls and has no third-party runtime scripts, font requests, or API dependencies. Contact links open the visitor's mail app; there is no pretend message-submission form. Theme preference is stored locally when browser storage is available.

## Interactions and accessibility

- Project category filters and keyboard-accessible native project-detail dialogs.
- An explorable three-stage voice pipeline. It is an architecture illustration, not a running AI call or an API-connected demo.
- Mobile navigation with expanded state and Escape dismissal.
- Light/dark theme switch and copy-email action with an honest fallback when clipboard access is unavailable.
- Semantic sections, skip link, visible keyboard focus, current-section navigation, live feedback, and reduced-motion support.
- Core content, project repository links, resume links, and email remain usable without JavaScript.
- Project artwork is original HTML/CSS illustration. It does not represent screenshots of a deployed product.

## Inspiration and content provenance

Used [Emma Bostian's developer-portfolios collection](https://github.com/emmabostian/developer-portfolios) as the starting point. Reviewed these listed portfolios:

- [Brittany Chiang](https://brittanychiang.com/): clear hierarchy across experience, project descriptions, and technology tags.
- [Lee Robinson](https://leerob.com/): concise introduction and straightforward professional links.

The layout, source code, illustrations, and identity here are original. No third-party portfolio code or assets were copied. The project outcomes in the detail dialogs are claims from the supplied resume; no additional benchmark results, testimonials, employment, or credentials were invented.

## Verification

`npm run check` validates JavaScript syntax. `npm run build` verifies required inputs and creates a fresh static output. Browser QA should cover desktop and mobile layouts, all project filters and dialogs, keyboard dismissal and focus restoration, navigation, theme persistence, clipboard feedback, local asset responses, and resume download. The local preview server is for development only; Vercel serves the static production files.
