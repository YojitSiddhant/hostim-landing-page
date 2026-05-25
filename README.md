# Hosting Landing Page (Bootstrap 5)

A fully responsive hosting landing page built from scratch using:

- HTML5
- CSS3
- Bootstrap 5 (CDN)
- Vanilla JavaScript

## Folder Structure

```
project-folder/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── hero/
│   ├── icons/
│   ├── testimonials/
│   ├── blog/
│   ├── logos/
│   └── illustrations/
├── assets/
│   └── fonts/
└── README.md
```

## How to Run Locally

Option 1 (simple):

1. Open `index.html` in your browser.

Option 2 (recommended: local server):

```bash
python3 -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

## Notes

- The Black Friday countdown target date is set in `index.html` via `data-countdown`. Update it to any future date if needed.
- Bootstrap JS features (navbar collapse, accordion) work via `bootstrap.bundle.min.js` included at the end of `index.html`.

## Placeholder Image Suggestions

This project intentionally uses lightweight inline SVG placeholders to keep it self-contained. If you want real images, add them inside `images/` and replace the placeholder blocks:

- `images/hero/`:
  - `hero-illustration.png` (server/cloud illustration)
- `images/logos/`:
  - `logo-1.svg` ... `logo-5.svg` (client/company logos)
- `images/testimonials/`:
  - `user-1.jpg` ... `user-3.jpg` (square headshots, ~256×256)
- `images/blog/`:
  - `blog-1.jpg` ... `blog-3.jpg` (wide thumbnails, ~1200×800)
- `images/icons/`:
  - small service icons (SVG preferred)

## CDN Links Used

- Bootstrap 5 CSS/JS: `cdn.jsdelivr.net`
- Bootstrap Icons: `cdn.jsdelivr.net`
