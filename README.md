# Varahi Flowers — Next.js

Varahi Flowers storefront built with **Next.js 16 (App Router)**. There is **no database and no server setup**: products, banners, festivals and page copy all live in TypeScript files, so the site deploys to Vercel as is, with no environment variables required. Design: ivory, burgundy, gold and olive; Playfair Display, DM Sans and DM Mono.

Orders and enquiries go to the business on **WhatsApp** (cart checkout and the enquiry form open a chat with everything typed in). The enquiry form can also open an email to the orders inbox.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Production: `npm run build && npm start`. Type-check: `npm run lint`.

## Pages

Every storefront page shares one layout (`app/(site)/layout.tsx`):

- **Announcement bar.**
- **Header:**
  - Menu on the left.
  - Logo in the centre.
  - On the right: language · sound on/off · search · cart · **Enquire**.
- **Footer:** contact details, locations and social links.
- **Floating WhatsApp chat button.**

| Route        | What it is |
|--------------|------------|
| `/`          | Homepage: **advertisement banner board** hero (`lib/banners.ts`), collections, favourites (add to cart), pooja, the next three festivals, story, values, social |
| `/shop`      | Catalogue with category tabs (`?category=Wedding`), search (`?q=jasmine`), sort, grid view, add to cart, sticky cart bar |
| `/cart`      | Cart with quantities, line totals and an order summary. **Checkout on WhatsApp** opens a chat with the business, with the items, quantities, total and optional delivery details already typed in |
| `/festivals` | Festival calendar: month tabs, a countdown to each festival, suggested flowers (add to cart) and "Plan your flowers" |
| `/enquiry`   | One common enquiry form for general questions, custom orders, weddings, festivals and wholesale. **Send on WhatsApp** opens a chat with the enquiry written out; **Send by email** opens an email to the orders inbox. Accepts `?type=` and `?festival=` presets |
| `/faq`, `/shipping`, `/refunds`, `/privacy`, `/terms` | Information pages (footer → Information). **Review the policy wording before going live** |
| `/sitemap`   | Human-readable sitemap. Search engines get `/sitemap.xml` and `/robots.txt` |
| `/home-banners` | **Photo-hero version of the landing page.** Identical to `/`, but with the original photo slideshow hero (slides in `heroSlides`, `lib/data.ts`). Hidden from search engines |

## Temple details and sound

- **Ornaments** (`components/temple.tsx`) are original SVG artwork in the brand palette:
  - a mango-leaf and marigold **toran** under the header
  - a **brass bell** in the hero that visitors can ring
  - **diya** lamps with flickering flames
  - **kolam** dividers and a soft kolam pattern on the sand sections
  - a **lotus** mark on section labels
  - arched, temple-doorway collection cards
  - a ritual ticker under the hero
  - a **gopuram skyline** across the top of the footer

  Everything respects the visitor's "reduce motion" setting.
- **Bells** (`lib/bell.ts`) are synthesised in the browser, so there are no extra audio files:
  - a three-swing temple bell for the hero bell, the header toggle and the welcome bell
  - a soft chime when something is added to the cart
  - a blessing bell on WhatsApp checkout and after sending an enquiry
- **Sound behaviour** (`lib/sound.tsx`):
  - Browsers block sound until the visitor interacts, so the first tap or key press rings a welcome bell and starts the ambient loop (`public/audio/divine-bell.mp3`).
  - The bell icon in the header turns sound on or off, and the choice is remembered. Feedback chimes stay silent while sound is off.
  - To stop sound starting on the first tap, set `WELCOME_BELL_ON_FIRST_INTERACTION = false` in `lib/sound.tsx`.

## Banner board (advertisement hero)

The main landing page (`/`) uses a banner board for ads as its hero. The original photo-slideshow hero is kept at `/home-banners`.

- **Managing banners.** Put the artwork in `public/banners` and list it in `BANNERS` in `lib/banners.ts`, in playing order. Each banner can have a link (`href`), optional dates (`startsOn` / `endsOn`, checked every hour) and `hidden: true` to pause it.
- **Sizes:**
  - desktop **1920 × 800 px** (12:5)
  - optional phone version **1080 × 1350 px** (4:5)
  - JPG, PNG or WebP. For other sizes, add `desktopSize` / `mobileSize` to the entry
- **Fit.** The board keeps one fixed shape, so its height never changes between slides. Banners in that shape fill it edge to edge. Any other shape is shown in full on a soft blurred backdrop, so an ad's text is never cropped. Controls sit below the artwork, never on top of it.
- **Phones.** They use the `mobile` version when one is listed, otherwise the full desktop banner.
- **Fallbacks:**
  - The three banners listed now are on-brand samples (`public/banners`, made with `scripts/sample_banners.py`). Replace them with your ads.
  - If every banner is hidden or outside its dates, the home page falls back to the photo hero automatically.
- **Switching back to the photo hero.** In `app/(site)/page.tsx`, render `<HomePage />` without the `hero` prop (as `app/(site)/home-banners/page.tsx` does).

## Toran options

Seven toran (doorway garland) designs live in `components/torans.tsx`:

| `TORAN_STYLE` | Design |
|---|---|
| `mango-marigold` | Mango leaf & marigold (current) |
| `marigold-strands` | Marigold strands curtain |
| `jasmine-swag` | Jasmine & rose swag |
| `brass-bells` | Brass bells & mango leaves |
| `temple-cloth` | Temple cloth thoranam with gopuram print |
| `festival-mix` | Grand festival toran |
| `lotus-kalasam` | Gold lotus & kalasam |

Preview them all at **`/toran-options`**. "Try on the website" shows one across the site in that browser only, with a banner to change or exit the preview. To make a choice permanent, set `TORAN_STYLE` in `lib/data.ts`. The page is hidden from search engines; delete `app/(site)/toran-options` once you've decided.

## Temple textures and scroll animation

- **Patterns** are small SVG backgrounds stored as CSS variables. Regenerate them with `python3 scripts/patterns.py`:
  - a gopuram pattern on the burgundy sections
  - a stone-jali lattice on the olive and sand panels
  - a temple-ceiling mandala behind page headings
  - a gopuram and pillar frieze band
  - a saree-border trim under the announcement bar
- **Scroll animation** (`components/ScrollReveal.tsx`) fades headings and text up as they come into view:
  - It uses a single IntersectionObserver and only animates opacity and transform.
  - Each element animates once.
  - It is skipped for visitors who prefer reduced motion.
  - With the CPU slowed 4×, scrolling stays at about 55–57 fps.

## Colours, logo and the Columbus section

- **Palette.** The site uses a light palette: ivory pages with soft blush, sage and cream bands, and burgundy, gold and olive as accents. The light-palette rules are grouped under `LIGHT PALETTE` at the end of `app/globals.css`, and the tints are variables at the top (`--blush`, `--sage`, `--cream`, `--sand`).
- **Logo size.** Set under `LOGO` at the end of `app/globals.css`.
- **Visit us soon in Columbus.** A highlighted homepage section (`components/ColumbusSection.tsx`) between Daily devotion and the festival calendar. The top bar's "Visit us soon in Columbus" link scrolls to it. "Pre-order for Columbus" opens the enquiry form with Columbus already selected (`/enquiry?location=columbus`), and "Notify me when it opens" starts a WhatsApp chat. When the store opens, update the text and the `STOPS` list in that file.

## Editing content

Edit the file, save, and redeploy (Vercel redeploys automatically on every push).

| What | File |
|------|------|
| Products, prices, photos, categories, homepage rows | `lib/products.ts` |
| Banner-board ads | `lib/banners.ts` |
| Festivals, contact details, locations, social links, hero slides, collections, page copy | `lib/data.ts` |
| Daily devotion photo, "Follow the petals" Instagram photos | `DEVOTION_PHOTO`, `SOCIAL_PHOTOS` in `lib/data.ts` |
| Toran design | `TORAN_STYLE` in `lib/data.ts` (preview at `/toran-options`) |

- **Festivals.** The 2027 dates follow the lunar calendar, so confirm them each year. Each festival's `suggested` list uses product `slug`s from `lib/products.ts`.
- **Hero banner.** It has a fixed height; any photo you drop in is cropped to cover it.
- **Policy dates.** `POLICY_UPDATED` sets the date shown on the policy pages.
- **Contact details, locations and social profiles.** The `SOCIALS` list drives the footer icons and handles; add YouTube, Pinterest and so on there.
- **WhatsApp number.** Edit `WHATSAPP_NUMBER` in `lib/data.ts`, or set `NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Environment

None are required. Both are optional overrides:

| Variable | Notes |
|----------|-------|
| `NEXT_PUBLIC_SITE_URL` | Your live domain, used in `sitemap.xml` and `robots.txt` (default `https://varahiflowers.com`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, e.g. `19473025736` |

## Products

All products are in `PRODUCTS` in `lib/products.ts`, grouped by category. Each entry:

```ts
{ slug: "malli-thoranam", name: "Malli Thoranam", category: "Garlands", type: "Jasmine & rose garland",
  price: 28, size: "2.5 ft · 4.5 ft", image: img(2), addedOn: "2026-09-01", featured: true },
```

- **Add a product.** Copy an entry and change it. `slug` must be unique (lower-case, dashes) because the cart uses it. `category` must be one of `CATEGORIES`.
- **Photos.** Product photos are in `public/images/prods` (`flower-01.webp` … `flower-20.webp`; `img(2)` is `flower-02.webp`). For a new photo, add the file and set `image: "/images/prods/your-photo.webp"`. Keep photos around 1600 px on the long side; `next/image` serves smaller sizes automatically.
- **Hide a product** with `hidden: true`, or delete its entry.
- **Homepage rows.** Three rows of four, and a product never appears in two rows:
  - **Featured.** Entries with `featured: true`.
  - **Recommended.** Entries with `recommended: true`, newest first.
  - **New arrivals.** The newest `addedOn` dates not already shown.

  Rows with fewer than four are topped up from the remaining products, newest first. "View all" on New arrivals opens the shop sorted newest first (`/shop?sort=newest`).
- **Categories.** Add or rename them in `CATEGORIES`. Empty categories are not shown in the shop tabs.

## Photography

- **Product photos** are in `public/images/prods` (20 photos, converted to WebP at up to 1600 px). The ones not shown in the homepage rows are reused in the Daily devotion section and the "Follow the petals" Instagram strip (`DEVOTION_PHOTO` and `SOCIAL_PHOTOS` in `lib/data.ts`; the strip takes any number of photos).
- **Site photos** (hero slides, collections, pooja and festival sections) are `public/images/image-1.webp` … `image-5.webp`. Replace them with real photos, keeping the same file names:

| File | Used for |
|------|----------|
| `image-1.webp` | Hero slide 1 |
| `image-2.webp` | Traditional garlands |
| `image-3.webp` | Pooja / hero slide 3 |
| `image-4.webp` | Wedding garlands / hero slide 2 |
| `image-5.webp` | Festival banner |

## What changed from the original

**Platform**
- Vite + Express + tRPC + MySQL + Manus OAuth → one Next.js App Router project with all content in TypeScript files: no database, no server APIs, no login.
- Fonts are self-hosted (`@fontsource`), so there's no Google Fonts request.
- Images go through `next/image`; the 1.8 MB logo is now served at the right size.
- The enquiry form now actually sends (it was a mock before), via WhatsApp or email.

**Design fixes** (all marked `FIX:` in `app/globals.css`)
- "Play sound" and "Enquire on WhatsApp" were stacked on top of each other in the same corner. They now sit in one column, and the hero caption keeps clear of them.
- The hero text, slide controls and caption were all absolutely positioned and collided on short or narrow screens. The text now sits in normal page flow, and the controls and caption share one bar.
- The hero heading now sits on its intended two lines on desktop (it used to break into four).
- The shop sub-navigation links had no spacing between them ("SHOP ALLFESTIVAL CALENDAR…").
- The shop grid/compact toggle did nothing; its class was applied to the wrong element.
- The cart page had almost no styles, and each row tried to fit four items into three columns. It's now fully styled and responsive.
- "Add to cart" / "Enquire" only appeared on hover, so phones and tablets couldn't reach them.
- The rotated "From our hands…" note hung below its section and overlapped text on tablets.
- The pooja section's left and right padding were swapped, so its text didn't line up with the rest of the page.
- Contact-strip labels fell back to 16 px body text and the strip was double-padded.
- The enquiry cart preview sat flush against the form, with unstyled items.
- The announcement bar, header and shop header overflowed on phones. On small phones the language picker moves into the menu.
- The mobile menu used a hard-coded offset; it now opens directly under the header.
- The cart is read after the page loads, so it no longer causes React hydration warnings.
- Added focus outlines, Escape to close the drawer and menu, scroll locking while the drawer is open, and reduced-motion support.

## Deploying to Vercel

1. Push this folder to a Git repository and import it in Vercel. It detects Next.js automatically; no build settings or environment variables are needed.
2. Optionally set `NEXT_PUBLIC_SITE_URL` to your live domain once it's connected.
3. Deploy. Every later push redeploys with your edits.

Both `package-lock.json` and `pnpm-lock.yaml` are included and up to date; Vercel uses pnpm when `pnpm-lock.yaml` is present.
