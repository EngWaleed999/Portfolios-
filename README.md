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

The direct email link and contact form use the standard `mailto:` protocol, asking the visitor's device or browser to open its configured default email handler. The contact form pre-fills the recipient (`eng.waleed.alodiny@gmail.com`), subject, and message with the visitor's details. The website does not send email automatically; the visitor reviews the draft and presses **Send**.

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


## Visual identity

The portfolio uses a midnight-blue, PlayStation-inspired console interface with electric-blue and cyan accents, animated project tiles, a swipeable project shelf, and glass-like system navigation. Technology labels keep recognizable hues while shared surfaces, typography, and spacing remain consistent across English and Arabic. Motion is progressive enhancement only: content remains visible when animation APIs are unavailable or reduced motion is preferred.
