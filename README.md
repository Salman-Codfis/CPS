# Codfis Prime Solutions – Webpage

A reusable React + Vite + TypeScript + Tailwind project scaffold for an IT staffing site.

## Quick Start
```bash
npm install
npm run dev
```

## Structure
- `src/components/ui` – Basic UI building blocks (Button, Card, Container).
- `src/components/common` – Site-wide parts (Navbar, Footer, SectionHeader).
- `src/sections` – Each page section in its own component for easy reuse.
- `src/data` – Content as data arrays; update here, UI updates automatically.
- `src/utils` – Small helpers like `cn` for class concatenation.
- `src/assets` – Logos and images.

## Customize
- Change brand colors in `tailwind.config.js` under `theme.extend.colors.brand`.
- Edit copy in `src/sections/*` or data in `src/data/*`.
- Swap the logo in `src/assets/logo.svg`.
