# The Aadhira Mobiles – Website

A premium, mobile-first service booking website for a mobile repair business in Chennai.

## Tech Stack
- React + Vite
- Tailwind CSS v3
- React Router DOM
- Leaflet.js + OpenStreetMap

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for Production

```bash
npm run build
```

Upload the `dist/` folder to Netlify, Vercel, or Cloudflare Pages.

## Configuration

Edit `src/data/config.js` to update:
- Shop name, phone, WhatsApp number
- Shop location (lat/lng)
- Service radius (default: 10 KM)
- Business hours

## Deploy to Netlify

1. Run `npm run build`
2. Drag & drop the `dist/` folder to netlify.com/drop
3. Done!

## Deploy to Vercel

```bash
npx vercel
```

## Pages
- `/` — Home page with all sections
- `/book` — Booking form with map

## Features
- Hero with animated stats
- Services grid (8 repair types)
- Home pickup info section
- Why Choose Us
- Brands we repair (12 brands)
- Service process timeline
- Before/After gallery
- Customer testimonials
- OpenStreetMap with service radius
- FAQ accordion
- Contact section
- Floating WhatsApp + Call FAB
- Sticky navbar
- Scroll reveal animations
- SEO meta tags
- Mobile-first responsive design
