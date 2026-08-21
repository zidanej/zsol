# ZSOL — Your Technology Partner

A single-page marketing site for **ZSOL**, a technology studio offering website development, app development, website/app customization, and data science services. Redesigned as a minimal, monochrome-first, premium studio brand built around the ZSOL mark — large whitespace, restrained typography, and a near-black/white palette with a single subtle accent color. Fully responsive for mobile and desktop.

## ⚠️ Placeholders — read before publishing

This repo currently contains **sample content**, not real client data:

- **Portfolio section** (`#work`) — 6 sample past projects (Orbital, Fernbank Clinic, Northline Freight, Marlow & Co, Hearth, Verdant Analytics) with invented outcomes/stats.
- **Testimonials section** (`#testimonials`) — 6 sample client quotes with invented names, roles, and companies.

These were added as layout placeholders so the page has something to show while the design was being built. **Before deploying this publicly, replace them with real projects and real client testimonials, or remove the sections entirely.** Presenting fictional client names, companies, or quotes as real is misleading to site visitors and should not go live as-is.

The only real personal information in this project is the contact email and LinkedIn URL in the Contact section and footer.

## Brand

The ZSOL mark is used in two forms, both derived directly from the source file you provided (`assets/icons/zsol-lockup.svg`), with no changes to the symbol's geometry:

- **`assets/icons/zsol-mark.svg`** — the abstract Z symbol only, cropped tightly and normalized to a single black fill, used in the nav, hero, and footer at different CSS sizes.
- **`assets/icons/favicon.svg`** — the same symbol centered on a small rounded off-white square, used as the browser tab icon.
- **`assets/icons/zsol-lockup.svg`** — your original full logo file (symbol + wordmark), kept unmodified in case you want it for a future use (e.g. a large brand splash, a PDF proposal, social preview image).

The footer has a near-black background (`#121212`, pulled directly from the mark's own fill color) so the mark's light/dark adaptability is visible in context — it's inverted there via a CSS `filter`, not a separate exported asset.

## Features

- Minimal, monochrome-first visual system with one restrained accent color
- Responsive layout (mobile, tablet, desktop breakpoints)
- Sticky navigation that turns solid/blurred on scroll
- ZSOL mark integrated into the nav, hero, and footer
- Animated hero graphic — process (Idea → Design → Build → Launch) traced in the shape of the letter "Z"
- Scroll-triggered, staggered reveal animations (respects `prefers-reduced-motion`)
- Services, process/approach, portfolio, testimonials, and contact sections
- Contact form wired to Formspree (AJAX submission, toast confirmation)

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties / design tokens, Grid, Flexbox — no framework)
- Vanilla JavaScript (no libraries or build tooling)
- [Google Fonts](https://fonts.google.com/) — Space Grotesk, Inter, JetBrains Mono (loaded via CDN)
- [Formspree](https://formspree.io) — contact form backend (no server code needed)

No frameworks, bundlers, or package manager are used. This is a fully static site.

## Project Structure

```text
zsol/
│
├── index.html              # Main page — structure & content only
│
├── css/
│   └── style.css           # All styles (design tokens + every section)
│
├── js/
│   └── main.js              # All interactivity (nav, animations, form)
│
├── assets/
│   └── icons/
│       ├── favicon.svg          # Browser tab icon
│       ├── zsol-mark.svg        # Symbol-only mark, used throughout the site
│       └── zsol-lockup.svg      # Original full logo file, unmodified
│
├── .gitignore
├── README.md
└── LICENSE
```

`style.css` and `main.js` are each single files, numbered and commented section-by-section, because the site is small enough that splitting further would add navigation overhead without real benefit. If the site grows significantly (e.g. a blog, more pages, a CMS), consider splitting `style.css` into `base.css` / `components.css` / `responsive.css` and `main.js` into smaller modules at that point.

## Running Locally

This is a static site — no build step, no server-side code, no dependencies to install.

**Option 1 — just open it:**
Double-click `index.html`, or open it in your browser directly.

**Option 2 — local server (recommended, avoids some browser file:// quirks):**
```bash
# Python 3
python3 -m http.server 8000

# Node (if you have npx available)
npx serve .
```
Then visit `http://localhost:8000`.

## Deployment

Since this is a static site, it can be deployed to any static host:

- **GitHub Pages** — push to a repo, enable Pages in Settings → Pages, select the branch/root.
- **Netlify** — drag-and-drop the folder in the Netlify dashboard, or connect the GitHub repo for automatic deploys.
- **Vercel** — import the GitHub repo; no build command needed (static output).

After deploying, come back and fill in the `og:url` and `og:image` meta tags in `index.html` with your live URL and a real preview image, for better link previews on social media.

## Known Limitations / TODO

- Contact form is front-end only — it shows a confirmation message but does **not** send anywhere yet. Wire it up to a form backend (e.g. Formspree, Getform) or your own API before relying on it.
- Portfolio and testimonials are placeholders (see warning above).
- No automated tests — this is a simple static marketing page, so none were added.

## Contact

**Email:** [zidanejawed3@gmail.com](mailto:zidanejawed3@gmail.com)
**LinkedIn:** [linkedin.com/in/zidanej](https://www.linkedin.com/in/zidanej/)
