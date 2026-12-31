# Go with Sam — Website Setup & Editing Guide

A clean, static 5-page website built with plain HTML, CSS, and minimal JavaScript (no build step required). Open `index.html` in any browser to preview it.

## 1. Update Your Links & Contact Info (One File)

Open [`js/main.js`](js/main.js) and edit the `SITE_CONFIG` block at the top:

- `calendlyUrl` — Replace `https://calendly.com/YOUR-CALENDLY-USERNAME` with Sam's real Calendly link. Every consultation button across all 5 pages updates automatically.
- `email` — Currently set to `samantha@gowithsamtravel.com`. Update if needed.
- `phone` / `phoneHref` — Currently set to `(406) 885-7136` (from your logo). Update if needed.
- `location` — Replace `[City, State]` with Sam's city/state (or leave blank).
- `socials` — Paste URLs for Instagram or Facebook. Leave unused ones as `""`.

*(Optional)* For visitors with JavaScript disabled, you can also find-and-replace `https://calendly.com/YOUR-CALENDLY-USERNAME` across the `.html` files.

## 2. Add Your Photos

Drop your real images into the `images/` folder using these exact filenames — each placeholder box automatically switches to your photo with zero code edits:

| Filename | Page | Recommended Size |
| --- | --- | --- |
| `hero-destination.jpg` | Home (`index.html`) | 1600 × 1200 px (4:3) |
| `sam-portrait.jpg` | About Me (`about.html`) | 1000 × 1250 px (4:5) |
| `trip-1.jpg` | Trips & Resources (`trips.html`) | 1200 × 900 px (4:3) |
| `trip-2.jpg` | Trips & Resources (`trips.html`) | 1200 × 900 px (4:3) |
| `trip-3.jpg` | Trips & Resources (`trips.html`) | 1200 × 900 px (4:3) |

*(Your original logo `Go with sam_20240503_165252_0000.png` is untouched; `logo-mark.png` is used in the header and footer, and `logo-wordmark.png`—globe + "GO WITH SAM" only—is displayed on the Contact page.)*

## 3. Fill In Templated Text

Every spot waiting for real copy is marked with `<span class="template-note">[...]</span>` so it stands out clearly while you review. Replace the bracketed text and remove the `<span class="template-note">` wrapper as you fill each section in:

- **`index.html`** — Welcome tagline, optional discovery call note, 3 highlight titles/blurbs, footer tagline.
- **`about.html`** — Intro line, 3 story paragraphs, 6 travel interests/specialties, 3 quick travel notes.
- **`how-it-works.html`** — Process details for Steps 1–4, **Service Fee amount/structure** inside Step 2 (Custom Trip Creation), 3 FAQ answers.
- **`trips.html`** — 3 sample itinerary titles, dates/regions, descriptions, stops, highlights, plus traveler resource guides/PDF links.
- **`contact.html`** — Business hours and optional response-time note (then remove the helper line about `SITE_CONFIG.socials`).

## 4. Pages Included

- `index.html` — Home
- `about.html` — About Me
- `how-it-works.html` — How It Works
- `trips.html` — Trips & Resources
- `contact.html` — Contact
