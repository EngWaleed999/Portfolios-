# Waleed Alodiny — Backend Engineering Portfolio

A bilingual English / Arabic responsive portfolio built with React, TypeScript, and Vite.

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

The production output is written to dist/.

## Deploy to Vercel

1. Import this GitHub repository into Vercel.
2. Select Vite as the framework preset (normally detected automatically).
3. Use pnpm build as the build command.
4. Use dist as the output directory.
5. Deploy. New pushes to the production branch can trigger deployments automatically.

No environment variables are required for the portfolio itself.

## CV download asset

The original CV PDF is stored as a Base64 text asset at public/cv-pdf-base64.txt. The download action decodes it in the browser and saves it as Waleed-Khaled-Alodiny-CV.pdf.

To replace the CV, encode the new PDF as a single-line Base64 string and replace that file. The public CV contains contact details, so keep it updated intentionally.

## Contact form

The form validates the required fields and opens a pre-filled email draft addressed to eng.waleed.alodiny@gmail.com. It does not store submissions or send them to a third-party service. A server-side form endpoint can be added later if automatic delivery is needed.

## Content maintenance

Most portfolio copy is kept in the copy object near the top of src/App.tsx, grouped by en and ar. Update both language versions together when changing a project, metric, timeline entry, or service.

The site intentionally avoids claims not supported by the CV or linked public work. The Vendure contribution is marked as an open, unmerged pull request.
