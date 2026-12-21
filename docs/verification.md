# Final verification

## Build and functional tests

- Production build: passed, with all seven project detail pages statically generated.
- TypeScript: passed. ESLint: passed.
- Playwright: 9 passed, using one worker in the final run.
- Every portfolio route returned successfully; all displayed images loaded; custom missing-page response verified.
- 20 supplied original images verified byte-for-byte against the archived copies.
- All ten specified homepage viewport widths tested for horizontal overflow, from 320px to 2560px; mobile route overflow checks also passed.
- Gallery filters, modal focus, previous and next controls, Escape handling, downloads, contact validation and email draft creation passed.
- Automated axe scans passed on the homepage at desktop, tablet and mobile widths and on the major secondary routes.
- Reduced-motion, WebGL unavailable, and no-JavaScript content verified. The WebGL pavilion rendered using Chromium software graphics and responded to a keyboard rotation control.
- The newly requested professional AI-generated portrait is verified on the homepage and About page.
- Desktop, tablet and mobile screenshots were captured and reviewed in two visual refinement passes. See screenshots/ for the final results.

## Lighthouse 13.9.1

The final audits ran against a local production server with Lighthouse's desktop and simulated mobile presets.

| Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 100 | 100 | 100 | 100 | 0.74s | 0.00 | 9ms |
| Mobile | 99 | 100 | 100 | 100 | 1.46s | 0.00 | 147ms |

Raw reports are in audit/desktop.json and audit/mobile.json.

## Local Playwright measurements

These are local lab measurements with a fresh browser context per device and no network throttling. Interaction duration is the longest observed Event Timing duration in the short tested interaction sequence, and does not establish field INP.

| Device | LCP | CLS | Observed interaction duration | Transfer | Script transfer |
|---|---:|---:|---:|---:|---:|
| Desktop | 364ms | 0.00 | 32ms | 442 KiB | 263 KiB |
| Mobile | 188ms | 0.00 | 56ms | 427 KiB | 257 KiB |

The original images total about 32 MiB. The full-dimension WebP project derivatives total about 3.5 MiB. Next/Image serves smaller responsive versions. The initial page transfer and script transfer are measured above; Three.js is loaded only after the interactive study is requested. Real-user Core Web Vitals will depend on production hosting, networks and devices.

## Configuration

Set SITE_URL to the production domain to populate absolute canonical URLs and the sitemap. Configure Resend credentials and a verified sender address to activate server email delivery. Live delivery was not tested because credentials were unavailable; the validated email-draft flow was tested. The original image groupings are editorial design collections. Public deployment has not been performed.
