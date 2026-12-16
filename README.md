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

The site does not contain or modify a copy of the CV. The download button opens the public GitHub Release asset at `https://github.com/EngWaleed999/Portfolios-/releases/latest/download/waleed_Alodiny_Backend_v3.pdf`. This is the stable latest-release URL for the current asset (`waleed_Alodiny_Backend_v3.pdf`). An optional `VITE_CV_RELEASE_URL` environment variable can override it.

If you publish a newer CV, upload the replacement PDF to a new latest release using the exact same asset filename, so the existing button continues to work. The URL pattern is:

```text
https://github.com/OWNER/REPOSITORY/releases/latest/download/EXACT-ASSET-FILENAME.pdf
```

No Vercel environment variable is required for the current release URL. If you ever need to override it, add `VITE_CV_RELEASE_URL` in Vercel Project Settings → Environment Variables or in `.env.local` for local development. The release repository and asset must remain public.

Do not commit the CV PDF to this portfolio repository. To update the CV, publish a new latest release and upload the new PDF with the same filename: `waleed_Alodiny_Backend_v3.pdf`.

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
