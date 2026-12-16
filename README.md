# Waleed Alodiny — Backend Engineering Portfolio

A bilingual English / Arabic portfolio built with React, TypeScript, and Vite.

## Run locally

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## CV download

The site does not contain or modify a copy of the CV. The download button reads `VITE_CV_RELEASE_URL` and opens the public GitHub Release asset configured there.

Use a stable GitHub latest-release download URL so that replacing the PDF in a new release keeps the button working, for example:

```text
https://github.com/OWNER/REPOSITORY/releases/latest/download/EXACT-ASSET-FILENAME.pdf
```

Add the exact URL as `VITE_CV_RELEASE_URL` in Vercel Project Settings → Environment Variables. For local development, add it to `.env.local`. The repository that hosts the release and its asset must be publicly downloadable for portfolio visitors.

Do not commit the CV PDF to this portfolio repository. To update the CV, replace the release asset using the same filename when creating a new latest release.

## Contact form

The contact form sends the visitor's name, email, selected topic, and message to `eng.waleed.alodiny@gmail.com` through FormSubmit's AJAX endpoint. If automatic delivery fails, it opens a pre-filled `mailto:` draft as a fallback.

On first use, FormSubmit sends an activation email to the recipient address. Confirm that email to activate delivery. FormSubmit documents that it holds submissions pending activation and forwards them after confirmation.

## Typography and content

The site uses the existing Thmanyah font files in `public/fonts/` for both English and Arabic: `thmanyahserifdisplay_Bold.otf` for headings and `thmanyahseriftext_Regular.otf` for body text.

Portfolio copy is maintained in the `copy` object near the top of `src/App.tsx`, grouped by `en` and `ar`. Update both language versions together.

The Vendure contribution is intentionally marked as an open, unmerged pull request. POS performance numbers are identified as load-test measurements, not production SLAs.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Select Vite as the framework preset.
3. Use `pnpm build` as the build command and `dist` as the output directory.
4. Add `VITE_CV_RELEASE_URL` to the project environment variables.
5. Deploy. Pushes to the production branch can trigger automatic deployments.
