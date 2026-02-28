# ZATAMNY — Premium Window Tinting

A high-end, cinematic one-page website for a professional car window tinting brand based in Podgorica, Montenegro.

![Hero Preview](navrh.png)

## ✨ Features

- **Three-atmosphere scroll** — Dark garage → light showroom → dark cinematic ending
- **Parallax hero** with floating car animation and ambient glow effects
- **3D tilt cards** with light sweep hover animations
- **Glassmorphism navbar** — transparent over hero, blurred on scroll
- **Scroll-triggered reveals** via IntersectionObserver
- **Fully responsive** — mobile-first, thumb-friendly CTAs
- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript
- **SEO optimized** — proper meta tags, semantic HTML, heading hierarchy

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | Semantic HTML5 |
| Styling | Vanilla CSS (custom properties, clamp, grid) |
| Interactions | Vanilla JavaScript (IntersectionObserver, rAF) |
| Typography | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |

## 📂 Project Structure

```
├── index.html      # Main page structure
├── index.css       # Design system & responsive styles
├── index.js        # Scroll effects, parallax, 3D tilt
├── navrh.png       # Hero car image
├── chameleon.jpg   # Chameleon tint film
├── standard.jpg    # Standard tint film
├── blue.jpg        # Blue tint film
└── safety.jpg      # Safety film
```

## 🚀 Run Locally

Serve the project with any static server:

```bash
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

## 📦 Deploy

Push to GitHub and import on [Vercel](https://vercel.com/new) — no configuration needed. Vercel auto-detects the static site and serves `index.html`.

## 📍 Brand Info

- **Brand:** Zatamny
- **Location:** Podgorica, Montenegro
- **Price Range:** €60 – €90
- **Contact:** Instagram [@proba1](https://instagram.com/proba1) · Phone 012 345 678

---

© 2026 Zatamny. All rights reserved.
