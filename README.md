# Vastra Villa — Luxury Saree Storefront (front end, phase 1)

An editorial, 3D e-commerce front end for a saree-only brand. It uses plain HTML, CSS and JS with no build step.

**Brand palette:** Deep Wine `#481B2B`, Antique Gold `#C3A16B`, Warm Ivory `#F8F3EA`, Forest Green `#263E35`, Dusty Rose `#D9B9B4`, Charcoal `#292522`.
**Type:** Cormorant Garamond (headings and italic editorial accents) with Manrope (body).

## Run locally
```
python -m http.server 5173
```
Open http://localhost:5173. Three.js, GSAP, Lenis, fonts and the demo photos load from CDNs, so an internet connection is needed.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home page. **A** 3D silk-ribbon hero with gold particles; intro statement; **B** shop by category (8 weaves); **C** new arrivals; **D** heritage story ("Every Thread Holds a Story."); **E** shop by occasion; **F** Signature Collection, a scroll-driven 3D installation; **G** best sellers rail; **H** craftsmanship techniques; **I** lookbook; exhibitions and trade enquiries; **J** newsletter and footer |
| `shop.html` | Shop All and every collection. Filters: price, colour, fabric, occasion, saree type, weaving technique, zari, availability. Sorting is included and everything is kept in the URL: `?cat=banarasi`, `?occasion=Wedding`, `?tag=new`, `?zari=Pure%20Zari`, `?q=red`, `?max=10000` |
| `product.html?id=N` | Product page. Gallery views: draped, full saree, pallu close-up, border, fabric texture, and a **3D view**. Also hover zoom, quantity (limited by stock), add to bag, buy now, PIN-code delivery estimate, fabric and blouse details, care notes, and related sarees |
| `wishlist.html` | Saved sarees |
| `cart.html` | Bag with quantities, move to wishlist and summary |
| `checkout.html` | Indian address (+91 mobile, PIN, state/UT, optional GSTIN), standard or express shipping, UPI, card, net banking or COD (₹50,000 cap). Coupons `VILLA10` and `WELCOME500`. Shows an order confirmation |
| `account.html` | Sign-in and registration (front-end demo, with a retailer/trade option), overview, order history, addresses, profile |
| `track.html` | Order tracking timeline. Try the demo order `VV-DEMO-1001` with mobile `9876543210` |

## Structure
- `assets/css/style.css`: the design system (tokens, components, motion, responsive rules at 1240 / 980 / 600 px)
- `assets/js/data.js`: catalogue of 24 sarees, plus categories, occasions, exhibitions and states. **Replace it with the API later.**
- `assets/js/app.js`: the shared shell. Loader, header with image mega menus (transparent over dark sections), smooth scrolling (Lenis), page transitions, bag, wishlist, account and orders store, quick view, search, product cards and scroll reveals
- `assets/js/three-scene.js`: Three.js hero ribbons, Signature Collection installation and product 3D viewer
- `assets/js/saree-art.js`: generated saree artwork for the full, border and 3D views
- `assets/js/home.js`, `shop.js`, `product.js`, `checkout.js`, `pages.js`: page logic

## Images: replace before launch
All photographs are **demo images from Unsplash** (free Unsplash License), hotlinked by ID in `data.js`. Replace them with Vastra Villa's own product photography before going live: the product photos must show the actual saree being sold. For each product, shoot the full saree, pallu, border, fabric close-up and a draped image.

## Placeholders to fill in
- WhatsApp number (`https://wa.me/910000000000` in `app.js`)
- Store address and social media links in the footer (`app.js`)
- Exhibition dates and venues (`data.js`)

## Not yet connected (backend phase)
The bag, wishlist, sign-in and orders live in the browser's localStorage only. Payments (Razorpay or Cashfree), OTP sign-in, the order API, inventory and per-saree barcodes, GST invoices, retailer ledgers with part payments, damaged-return tracking, and godown, shop and exhibition stock all come with the backend.
