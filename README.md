# NINENUH CAFÉ — bilingual website

A complete single-page website for NINENUH CAFÉ (និននុ), built around the café's
own photography and the menu artwork from your PDFs. English + Khmer, switched
instantly with no page reload.

```
Ninenuh-Website/
├── index.html
├── css/style.css
├── js/config.js      ← business facts (phone, address, hours, socials)
├── js/i18n.js        ← every string in English and Khmer
├── js/app.js         ← language switch, nav, lightbox, reveal, map links
└── assets/
    ├── photos/       ← your 8 photographs (optimised JPEG)
    └── menu/         ← the two menu boards from your PDFs
```

## Open it

```bash
cd ~/Desktop/Ninenuh-Website
python3 -m http.server 8899
# http://127.0.0.1:8899        (English)
# http://127.0.0.1:8899/?lang=km  (Khmer)
```

Opening `index.html` directly also works; the map iframe needs internet.

## What is on the page

| Section | Contents |
|---|---|
| Home | Hero photograph, headline, Order / Find us buttons, three facts |
| About | Two interior photos, the wall quote, the café's story |
| Menu | Happy-hour promos, jasmine teas and coffees with real prices, both menu boards (click to enlarge) |
| Gallery | Eight photos in a mosaic, click for a full-screen viewer with arrow keys |
| Why us | Coffee, tea, room, delivery |
| Visit | Address, phone, delivery, Google map, call and directions buttons |
| Footer | Brand, quick links, phone |

Language switcher sits in the navigation (EN | ខ្មែរ). The choice is saved in
`localStorage` and restored on the next visit; `?lang=km` also works for sharing.

## Editing

- **Phone, address, hours, socials:** `js/config.js`. Anything left empty is hidden
  automatically — nothing is invented.
- **Any text, in either language:** `js/i18n.js`. Keys match `data-i18n` attributes.
- **Menu items and prices:** `index.html` (the `<ul class="menu__list">` blocks)
  plus the matching `item.*` keys in `js/i18n.js`.
- **Photos:** drop new files into `assets/photos/` and point the `src` at them.

## Where the content came from

Everything factual was taken from the material you supplied:

- Café name **NINENUH CAFÉ** (និននុ) — from the menu artwork.
- Address **St 5C, Steung Mean Chey, Phnom Penh**, phone **093 98 88 15**,
  “Available on Foodpanda” — printed on the coffee menu PDF.
- Prices: jasmine teas **L $2.50**; iced latte **M $1.62 / L $1.99**;
  Guatemala single origin **M $2.17 / L $2.68**.
- Promotions: **15% off when you buy two coffees** (morning happy hour) and
  **buy L, get an M free** — both from the promo PDFs.
- Photographs: your eight uploads. Menu boards: rendered from your two menu PDFs.

Nothing about opening hours, social accounts, awards, staff or history was
invented — those blocks simply do not appear until you add them.

## Still missing (add when you have them)

1. **Opening hours** → `js/config.js`, e.g. `hours: '7:00 – 20:00, daily'`.
2. **Social links** → `socials: { facebook: 'https://…', instagram: 'https://…' }`.
3. **Foodpanda shop link** (currently the delivery mention is text only).
4. A native Khmer speaker should read `js/i18n.js` once — the Khmer was written
   carefully, but menu wording is exactly the kind of thing a Cambodian
   regular would phrase slightly differently.

## Technical

- No frameworks, no build step, no tracking. ~30 KB of HTML/CSS/JS plus images.
- Responsive: 4-column gallery → 2 → 1; nav collapses to a burger under 900 px.
- Images are progressive JPEGs, lazy-loaded below the fold, `width`/`height` set
  to avoid layout shift.
- Accessibility: focus rings, keyboard lightbox (← → Esc), `aria-pressed` on the
  language buttons, `prefers-reduced-motion` respected.
- SEO: descriptive title/description, Open Graph tags, one `<h1>`, semantic sections.
