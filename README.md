# jdh-cyber-portfolio

Personal security engineering portfolio for Julius Davis-Hochstein: a blue team / red team site with an ATT&CK-mapped command sandbox that turns red team activity into blue team detections.

Static site (HTML, CSS, ES modules) with [Preact](https://preactjs.com) + [htm](https://github.com/developit/htm) vendored locally - no framework build, no third-party scripts at runtime. One small Cloudflare Pages Function returns the visitor's own IP/network for the "this visit, as a log event" panel; nothing is logged or stored.

## Layout
```
public/                      site root (what gets served)
  index.html                 page shell
  assets/app.js              the site (generated from design/ by tools/convert.py + tools/patch.py)
  assets/styles.css          styles (same origin, so the CSP needs no 'unsafe-inline')
  assets/vendor/             preact + htm, pinned copies
  control-mapping.html       NIST CSF 2.0 / CIS v8 mapping (+ assets/control-mapping.*)
  samples/                   sample OOB advisory
  .well-known/security.txt
  _headers                   security headers for Cloudflare Pages
  404.html, robots.txt, favicon.svg
functions/api/visitor.js     GET /api/visitor - visitor IP/ASN from the request itself
design/Teams.dc.html         the canvas design this site was generated from
tools/                       convert.py, patch.py, local test server, headless browser test
build.mjs                    copies public/ to dist/ and stamps the footer date + commit
```

## Before the first deploy
1. Blue team resume PDF is already in `public/` - replace `Julius_Davis-Hochstein_Resume_Blue_Team.pdf` (same name) whenever it changes.
2. Optional: show the domain in the footer once it is registered (footer block in `public/assets/app.js`).
3. Optional: add `<meta property="og:url" content="https://YOUR-DOMAIN/">` to `public/index.html`.

## Deploy on Cloudflare Pages (free)
1. Create a GitHub repo under `JDH-Cyber` (public - it is a portfolio piece) and push this folder.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Build settings: **Framework preset:** None · **Build command:** `node build.mjs` · **Build output directory:** `dist`.
4. Deploy. The site is live at `<project>.pages.dev`; `/api/visitor` deploys automatically from `functions/`.
5. Custom domain: Pages project → Custom domains → add the domain (easiest if the domain's DNS is on Cloudflare).

## Domain hardening (DNS)
- DNSSEC on.
- CAA record limiting certificate issuers (Cloudflare Pages uses Let's Encrypt / Google Trust Services; check the dashboard before locking it down).
- If no mail is sent from the domain: `MX 0 .` (null MX), `TXT v=spf1 -all`, `_dmarc TXT v=DMARC1; p=reject; adkim=s; aspf=s`.
- If you add mail later: real SPF + DKIM from the provider, keep DMARC at `p=reject`.
- The footer says "SPF / DKIM / DMARC enforced" - keep it true.

## After deploy - verify
- securityheaders.com and developer.mozilla.org/observatory: aim for A+ (the CSP has no `unsafe-inline` or `unsafe-eval`).
- ssllabs.com/ssltest: A+.
- Once everything is stable for a few weeks, add `; preload` to the HSTS header and submit at hstspreload.org (hard to undo - only when sure).
- Tap the Dot card on an iPhone and an Android phone over cellular.

## Changing content
- Small text edits: search for the text in `public/assets/app.js` and edit it there.
- Bigger design changes: change the canvas design, save it over `design/Teams.dc.html`, then `npm run regen` (overwrites `public/assets/app.js` and `styles.css` - re-apply any direct edits).
- Preview locally: `npm run preview`, then open http://127.0.0.1:8787 (serves with the production headers and a mock `/api/visitor`).

## Security notes
- Content-Security-Policy: `default-src 'none'`; scripts, styles, images and fetches from this origin only, plus Google Fonts. No inline script or style.
- The command sandbox only pattern-matches text the visitor types. Nothing is executed; examples use placeholders (`<target>`, `<url>`) instead of working targets or payloads.
- `/api/visitor` echoes only what the visitor's own request contains and sets `cache-control: no-store`.
