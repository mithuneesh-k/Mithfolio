# Mithfolio

Personal portfolio for Mithuneesh Kanagaraj. The site runs on Next.js and Vercel, with Sanity Studio as the authenticated content editor.

## What you can edit

Open `/studio` and sign in with the Sanity account added to the project. From the Studio you can edit site settings, projects and case studies, skills, experience, education, and certifications. The Presentation tool previews drafts in the portfolio and supports click-to-edit. Publishing content updates the site without editing React or JSON files.

Each project has its own `/projects/<slug>` page. Project content supports a summary, rich-text overview, case-study sections, role, team, timeline, technologies, verified outcomes, a cover image, screenshots, repository and live links, and search metadata. A new project creates its detail route automatically. The slug is its URL; changing it changes the route.

## Local setup

Requirements: Node.js 22.12 or newer and npm.

1. Create a Sanity account and project at [sanity.io/manage](https://www.sanity.io/manage). Use a `production` dataset.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID` to the new project's ID. Keep `SANITY_API_READ_TOKEN` server-only. Create a viewer token for draft preview; never give this token write permissions.
3. In the Sanity project, add `http://localhost:3000` under API → CORS origins and allow credentials.
4. Install dependencies and start the site:

   ```sh
   npm install
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) for the portfolio or [http://localhost:3000/studio](http://localhost:3000/studio) for the editor.

Until a Sanity project ID is configured, the portfolio uses the existing JSON in `src/content/`. Those files also serve as the one-time source for importing your current content.

## Import the current content

The import script creates Sanity documents from `src/content/` and uploads the current project cover images. Create a temporary Sanity token with write access, then run the script with that token in the current terminal only:

```powershell
$env:SANITY_API_WRITE_TOKEN = "your-temporary-write-token"
npm run content:import
Remove-Item Env:SANITY_API_WRITE_TOKEN
```

After confirming the content appears in Studio, revoke the temporary write token. The website only needs the viewer token for draft previews.

## Vercel deployment

Keep the project connected to its Git repository and set these environment variables in Vercel for Preview and Production:

- `NEXT_PUBLIC_SITE_URL` — your public site origin, such as `https://mithfolio.vercel.app`
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — the Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` — `production`
- `NEXT_PUBLIC_SANITY_STUDIO_URL` — the Studio URL, usually `https://mithfolio.vercel.app/studio`
- `SANITY_API_READ_TOKEN` — a Sanity viewer token; do not prefix it with `NEXT_PUBLIC_`

Also add the production site origin to Sanity's CORS origins with credentials enabled. Deploy once after setting the environment variables. Future publishing and draft changes flow through Sanity's live integration; they do not require a source edit or a Git commit.

## Project structure

```text
app/                         Next.js routes, project pages, Studio, and draft preview endpoints
sanity/schemas/              Editable content types and validation
sanity.config.js             Studio, visual preview, and document-to-route mapping
src/components/              Existing portfolio presentation components
src/content/                 Local fallback content and import source
src/lib/portfolioContent.js  Sanity queries and local fallback mapping
scripts/import-content.mjs   One-time JSON-to-Sanity import
```

## Commands

- `npm run dev` — run Next.js locally.
- `npm run build` — build the production site.
- `npm start` — run the production build locally.
- `npm run sanity` — run the Sanity CLI Studio tools.
- `npm run content:import` — import the current local JSON content.
- `npm run lint` — run ESLint.
