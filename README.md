# Lalit Suthar — Interior Design & 3D Visualization

A Next.js App Router portfolio for Lalit Suthar, featuring twenty original renders grouped into seven editorial design collections. The architectural editorial design pairs Instrument Serif with Manrope, warm ivory and espresso. The abstract pavilion is a standalone website visualization.

## Local development

Requires Node.js 22.12+ and npm (10.5+ recommended by camera-controls).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run lint
npm run build
npm run start
npm test
```

Playwright uses installed Google Chrome by default. Set `CHROME_PATH` for a different Chromium executable. The browser test suite assumes contact delivery is unconfigured so it can exercise the email draft flow without sending real mail.

## Project organization

- `src/app` — homepage, project index, statically generated detail pages, about, contact, API, SEO and custom 404
- `src/components` — reusable layouts, navigation, galleries, animations and on-demand spatial study
- `src/data` — centralized image, project and profile metadata
- `assets/originals` — byte-for-byte original supplied images
- `public/images/projects` — full-dimension WebP derivatives, delivered responsively through Next/Image
- `public/documents` — downloadable original résumé
- `docs` — creative direction, image inventory, mockup and test screenshots

To add a collection, archive its supplied originals, create WebP derivatives and add dimensions, descriptive alt text and asset information to `src/data/images.json`. Add a collection object to `src/data/projects.ts`; the index, detail route, navigation and sitemap update from that data automatically. Keep editorial titles and claims grounded in confirmed information.

## Contact delivery

Copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` to a Resend API key and `CONTACT_FROM_EMAIL` to a verified sender address. Set `CONTACT_TO_EMAIL` only if you want to override Lalit's résumé email. The server validates request fields, checks a honeypot and rate limits valid requests per forwarded IP (five every ten minutes). The in-memory limiter is instance-local on serverless hosting. A shared persistent limiter should be configured if a production deployment needs cross-instance enforcement.

Without email credentials the form validates and generates an explicit email draft, and the direct email, telephone and WhatsApp links are available. A success message is only returned after the email provider accepts the request.

## Vercel deployment

Import this project into Vercel, choose the Next.js framework preset and use the default build command. Set `SITE_URL` to the confirmed public origin and the optional email environment variables. Redeploy after assigning the domain so canonical URLs, Open Graph and sitemap URLs use it. No domain has been assumed. The sitemap remains empty until the public origin is configured. Keep the environment variables private and authorize publication before deploying Lalit's contact details.

## Quality and limitations

The interactive pavilion is loaded only when requested on a compatible desktop browser. It supports drag rotation and keyboard-accessible rotation controls; the illustrated study is available on touch, reduced-motion or unavailable WebGL configurations. The personal portfolio images are original design renderings and the groupings are provisional editorial collections. Email delivery requires the configuration above.

## Profile image

The current homepage and About portrait uses the requested professional AI-generated headshot. Its high-resolution and 35 × 45 mm print-size versions are in `docs/`. The résumé-extracted original portrait remains archived in `public/images/profile/`.

## Performance audits

After a production build, run `npm run audit:site` to start a local production server and run Lighthouse on desktop and mobile. Reports and summary are saved in `docs/audit/`. The Playwright suite captures a separate local browser measurement in `docs/performance.json`, plus desktop, tablet and mobile screenshots in `docs/screenshots/`.

Final build, test results, Lighthouse scores and local performance measurements are recorded in [docs/verification.md](docs/verification.md).
