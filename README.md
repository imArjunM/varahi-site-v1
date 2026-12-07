# Varahi Flowers — UI demo

A demo of the Varahi Flowers storefront and admin for client review. It has **no database and no outside services**: everything is read from `src/data/mock-data.ts`.

## Run / deploy
```bash
npm install
npm run dev        # http://localhost:3000
```
**Vercel:** import the repo and click Deploy. No environment variables are needed. You can optionally set `NEXT_PUBLIC_SITE_URL` to the deployed URL so the SEO links point there.

## Admin demo login
`/admin` — **demo@varahiflowers.com** / **varahi-demo** (also shown on the login page, with a "Fill in demo login" button).

## How the demo behaves
- **Storefront:** every page works, including the shop filters, search, product pages, the cart (which stays saved in the browser) and the WhatsApp enquiry. The enquiry opens WhatsApp with a filled-in message to 947-302-5736.
- **Admin:** all screens work. Price edits, stock and publish toggles, bulk price updates, duplicate, delete, categories, enquiry status and notes, and photo previews all update on screen. **Nothing is saved**, and everything resets on reload. The admin shows a banner saying so.
- **Changing the demo content:** edit `src/data/mock-data.ts`. It holds the products, categories, sample enquiries, store settings and the demo login.
