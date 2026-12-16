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

The contact form opens a pre-filled Gmail compose window addressed to `eng.waleed.alodiny@gmail.com`. The visitor's name, email, selected topic, and message are included in the draft. The visitor reviews the details and presses **Send** in Gmail; the website does not send the email automatically. If the browser blocks the new tab, the site opens Gmail compose in the current tab. The visitor may need to sign in to their Google account.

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
