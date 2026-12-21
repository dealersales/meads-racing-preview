# Meads Racing — website design preview

A design preview for **Meads Racing**, Unit B Station Road, Ampthill, Bedfordshire, MK45 2RB.

Prepared by Digital Sales Consultants, 12 December 2026. Not live — noindexed, so search engines ignore it.

**View it:** https://dealersales.github.io/meads-racing-preview/

---

## The template choice

We have three dealer templates in the GitHub org. This one is the **Pulse V1** skin — dark shell, heavy geometric sans, dashboard filter bars.

| Template | Look | Why not / why |
|---|---|---|
| Parkside | plain Bootstrap, light | Too generic for a motorsport dealer |
| Prestige | Playfair serif, premium car dealer | Reads "prestige car showroom", wrong for motocross |
| **Pulse V1** | **dark shell, Montserrat, filter bars** | **Used — dark, bold, spec-led; matches the existing dark site and suits a race paddock** |

Re-coloured to the dealer's own brand, sampled from the logo file: blue `#0093fb` and red `#fb010b` on a `#14161a` shell. The live site currently uses a magenta `#dc0083` accent that does not appear anywhere in the logo.

---

## What this fixes, against the audit findings

| Finding | What the design does |
|---|---|
| **C1** No analytics | `assets/js/site.js` — consent-gated GA4 loader and four conversion events (phone, WhatsApp, email, form). Blank ID until the property exists. |
| **C2** Sold bikes on the stock page | Built from `?status=ACTIVE` only: 27 bikes, no sold or reserved stock, sitemap matches the page exactly. |
| **C3** No model pages | 10 model/category pages (KTM SX-F, KTM SX two-stroke, enduro & trail, Husqvarna FC, Gas Gas MC, Honda CRF, Yamaha YZ, GPX Moto, electric, kids & youth) with their own H1, intro copy and ItemList schema. |
| **C4** Thin schema | `AutoDealer` sitewide (NAP, geo, area served, sameAs), `Vehicle`+`Product` per bike, `BreadcrumbList` on every inner page, `CollectionPage`+`ItemList` on listings. |
| **C5** 404s, no canonicals | Real `404.html`, self-referencing canonical on all 45 pages. |
| **H1/H2/H3** Title and H1 faults | One H1 per page (verified 46/46), "Enquiry (Clone)" style titles gone, one meta description per page, all within length. |
| **H6/H7** Bad vehicle schema | No self-authored review or `aggregateRating`, no `numberOfDoors`, engine hours are an `additionalProperty` not `mileageFromOdometer`, no nulls. |
| **H8** Card content | Every card: year, engine size, engine hours, condition, price, "free UK delivery". Badge on the front of the card, not buried. |
| **H9** No contact form | Working-looking enquiry form on `/contact` with a bike selector, plus WhatsApp and phone on every page. |
| **H10** Facebook reviews | Dated Google reviews only, attributed by name and date, and a note that the Facebook ones are no longer shown. |
| **H11** Company details | Legal name, company number and registered office in the footer of every page. |
| **H12** Warranty contradictions | Three tiers, one wording, lists of what is and is not covered. |
| **M1/M2** Performance and images | Every image has width/height, lazy loading below the fold, fonts preloaded and self-hosted, CSS is 11 KB. |
| **M3/M4** Gmail address, unworked listing | Domain email shown throughout (placeholder — see below); hours now read "By appointment" rather than "Appointment Only". |
| **L1** `llms.txt` | Written, and referenced from every page head. |

---

## The shop is now part of the same site

The Shopify store is live at `meads-racing.myshopify.com` on the stock **Trade** theme (theme store id 2699), and it is not on the dealer's domain at all. So every product page, every collection and every "buy" click currently earns nothing for `meadsracing.co.uk`, and the customer crosses from one design into another one at the point of purchase.

This preview folds the shop into the same build:

- `/shop.html` — all 68 products, with category chips (Bike care 32, Clothing 12, Race kits 6, Used parts 5, Toy models 10, Bike showroom 4), search and sort. All client-side, state in the URL.
- `/shop/<handle>.html` — 68 product pages with gallery, variant picker, Product + BreadcrumbList schema, related products.
- Basket: kept in `localStorage`, drawer on every page, opens on add, quantity and remove work.
- **Checkout is still Shopify.** The basket button builds the store's own cart permalink (`/cart/<variant>:<qty>,…`) and drops the customer into Shopify's real checkout. Verified: a two-item basket resolves to `/cart/56633382502785:1,56633436078465:2` and Shop's checkout returns 302 from the live store.
- Products and images are a snapshot of `/products.json` taken 12 December 2026 (`data/shopify-products.json`, 178 images local). To refresh: re-run the fetch, re-run the build.

**What this does not change:** Shopify is still the till — products, stock, prices, shipping, VAT and payment all stay in Jason's admin. Nothing about his day-to-day changes. Only the storefront pages are ours.

**To run it for real, one of two things is needed from Jason:**

1. **Storefront API token** (custom app, `read_products`) — the build pulls live products and prices nightly; or
2. **Keep the snapshot** — we re-run the build when he adds stock.

Either way, one change in his Shopify admin makes the checkout URL sit on his own domain: add `shop.meadsracing.co.uk` (or make `meadsracing.co.uk` primary) under Domains.

---

## Shop data worth telling Jason

- **14 of his 27 Shopify collections are empty** (Body Armour, Boots, Exhaust Systems, GasGas, Honda, Husqvarna, Kawasaki, Knee Braces, neck brace, New Helmets, New In, New Parts & Accessories, Seat covers, Stark, Suzuki, Triumph, Workshop, Yamaha). A customer clicking those in his current store sees "no products".
- **One exact duplicate product** — Brake Cleaner Aerosol 400ml exists twice; dropped from this build.
- **4 Amped electric kids' bikes live in the shop** (Bike showroom) and are **not** in the bikes feed — so the website claims 27 bikes in stock while the shop quietly sells 4 more.
- **"FACTORY KTM JEFFREY HERLINS REDBULL #84"** — "Herlins" should be Herlings. Kept as he wrote it.
- **9 products have no product type** and one has no description, so they only appear because the build infers a category from the title.
- Product titles are shouted in the admin (GRITT, MEADS-MOTO DRY ROBE) — the build title-cases them for display only.

---

## Things to correct before this goes near Jason

- **`hello@meadsracing.co.uk` is a placeholder.** No mailbox exists yet.
- **No finance anywhere.** They are not on the FCA register, so no finance CTA, no representative example, no credit-broking wording — this deliberately ignores the usual DSC finance block on VDPs.
- **Suzuki RM250 (133304) is excluded.** The live feed prices it at £15,999 with a 999 mileage placeholder. It is held out of this preview until Jason confirms the price.
- **ZX Moto MX 250 (130942)** is listed in the feed as make `{other}` / model `{other models}` — the design calls it ZX Moto MX 250 from the variant. Needs confirming.
- **Warranty tiers** are described as Bronze 1 month / Silver 3 / Gold 6 from the homepage. The inclusions list is indicative and needs Jason to confirm before it is published.
- **Forms are disabled** in the preview, and so are the "send" buttons. A real build needs a form endpoint and a consent line.
- **Hours** are shown as "By appointment, Monday to Saturday; closed Sunday" — the same honest position, worded so it does not read as permanently closed. The Google listing needs the same treatment.

---

## Files

- `index.html` — homepage
- `bikes-for-sale-in-ampthill.html` — full stock list (27 bikes)
- `shop.html` + 68 × `shop/*.html` — the shop, from the Shopify catalogue
- 10 × `*-for-sale-in-ampthill.html` — model and category pages
- `used/*.html` — 27 vehicle pages
- `warranty.html`, `we-buy-bikes.html`, `reviews.html`, `about-us.html`, `contact.html`, `privacy-policy.html`, `404.html`
- `assets/` — CSS, JS, Montserrat woff2, logo, bike photography (dealer's own)
- `sitemap.xml`, `robots.txt`, `llms.txt`

Built from the dealer's own live inventory feed (`/api/inventory?status=ACTIVE`) and their own photography — no stock imagery.

---

*Design preview for discussion. Not for publication.*
