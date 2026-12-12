# Clayton Bakery & Cafe — Modern Multi-Page React Website

A responsive, multi-page React JS website for **Clayton Bakery & Cafe** in Clayton, North Carolina, built with Vite, React Router, Tailwind CSS, and Google Local Business JSON-LD structured data.

## Pages

- **`/` — Home & Our Story**: Editorial hero, dual CTAs (`View Cafe Menu` and `Inquire About a Custom Cake`), featured bakery highlights, and the family-owned story.
- **`/menu` — Cafe Lunch & Bakery Menu**: Interactive category filter (`All Offerings`, `Cafe Lunch`, `Bakery`) covering Artisanal Paninis, Fresh Salads & Soups, Daily Pastries & Goods, and Signature Treats, plus an at-a-glance menu table.
- **`/custom-cakes` — Custom Cake Order Inquiry Builder**: 4-section interactive cake consultation form (Contact Information, Event Details, Cake Specifications, Inspiration & Budget) with live image upload previews, real-time specification sidebar, and confirmation summary.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (e.g., `clayton-bakery-cafe`).
2. Add the remote and push the committed `main` branch:

```bash
git remote add origin https://github.com/<your-username>/clayton-bakery-cafe.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

- **Recommended (Git Integration)**: Import the pushed GitHub repository in the [Vercel Dashboard](https://vercel.com/new). Vercel automatically detects Vite (`npm run build`, output directory `dist`) and applies the SPA routing rewrites in `vercel.json`.
- **CLI Deploy**:
  ```bash
  npx vercel --prod
  ```
