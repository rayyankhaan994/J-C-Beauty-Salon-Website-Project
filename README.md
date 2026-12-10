# J&C Beauty Salon website

A responsive React + TypeScript + Tailwind/Vite website built with the five supplied salon images. The gallery lightbox, mobile menu, section navigation, offer detail toggle and WhatsApp links are functional.

## Run locally
1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Edit salon details
Change `src/config.ts` to edit the salon name, WhatsApp number, contact numbers, address, social URLs, opening hours and offer text. The supplied Google Maps and poster details conflict, so the address, contact numbers and hours are visibly marked as drafts pending owner confirmation. Do not publish those details until confirmed.

## Images
Replace files in `public/images/` to update the website photos. Keep the same filenames or update the references in `src/App.tsx`.

## Publish
Build with `npm run build`, then deploy the generated `dist/` folder to GitHub Pages, Netlify, Cloudflare Pages or another static host. No backend or paid API is required.
