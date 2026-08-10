# Shark Foundation Repair — Landing Page

Dark industrial landing page for **Shark Foundation Repair LLC**, Altus, OK.
Static HTML/CSS/JS — no build step, no dependencies, no CDNs (fonts are self-hosted in `fonts/`).

## Run it

Open `index.html` in any browser. That's it.

## Deploy (free options)

- **Netlify**: drag the whole folder onto https://app.netlify.com/drop
- **GitHub Pages**: push the folder to a repo → Settings → Pages → deploy from branch
- **Vercel**: `vercel` from this folder

## Editing copy

All text lives in `index.html` — sections are labeled with `<!-- ===== NAME ===== -->` comments.
Colors and fonts are CSS custom properties at the top of `styles.css` (`:root` block) — a rebrand is a one-block edit.

## ⚠ Verify with the owner before launch

- **"Licensed & insured"** wording in the trust bar (marked with a `VERIFY` comment in the HTML).
- Service list (pier & beam, slab, leveling, concrete/masonry, drainage) — drafted from public listings + standard regional offerings, not confirmed by the owner.
- Service-area towns in the "Serving Southwest Oklahoma" card.
- If the owner provides real numbers (years in business, jobs completed), they'd fit the trust bar — currently qualitative on purpose (no invented stats).

## Assets (added 2026-08-09)

`assets/` contains media pulled from the company's own Instagram (@shark_foundation_repair_):
- `brand/logo-shark.png` — the official shark-plank logo, extracted from their sticker art (black background keyed out). Used in the contact section.
- `brand/mascot.jpg` — their profile-picture mascot (muscle shark with phone-number sign). Used in nav, About, favicon.
- `brand/favicon-64.png` — circular mascot favicon.
- `gallery/work-01..06.jpg` — real job photos from their Instagram carousel, lightly enhanced (exposure/sharpness) and compressed for web. Captions in `index.html` describe only what's visibly in each photo.

If the owner ever provides original logo files (vector/hi-res), swap `logo-shark.png` — the extraction is good but a source file would be better.

## Animations (added 2026-08-09)

- **Rigged live mascot (hero):** the mascot was extracted from its avatar background
  (`mascot-full.png`) and cut into animation layers — `mascot-base.png` + `mascot-arm.png` (waving hand,
  pivots at the wrist) + `mascot-tail.png` (sway, pivots at the hip). He swims in ~2.6s after load,
  floats, waves periodically (continuously on hover), with rising bubbles and a "Call me — 24/7" speech
  bubble. The whole mascot is a tel: link. Pure CSS; layer offsets are % positions of the 300px source grid.
- **Swim-up chomp reveal (contact):** the plank-logo shark rises TOWARD the viewer as you scroll —
  fades in small/dim/blurred behind the wooden "Free estimates" sign, grows to full size (scroll-scrubbed),
  bites at p ≥ 0.34 (sign halves fall along a jagged bite line), the phone number is revealed, and he
  scales past the camera and fades. Driven by a tiny rAF engine in `script.js` that sets `--p` (0→1
  viewport progress) on any `[data-scroll-drive]` element; reverses if you scroll back up.
- **Scroll parallax:** hero blueprint + headline drift at different rates; gallery photos parallax inside
  their frames. All driven by the same `--p` variable.
- **Brand presence:** breathing nav avatar, ghosted plank watermark in the warning-signs panel, drifting
  plank logo above the footer.
- **Fallbacks:** `prefers-reduced-motion` shows everything static (sign hidden, phone + shark visible);
  without JS the phone number is always visible (`html:not(.js)` gate).

## Phase 2 slots (already reserved in the HTML)

`index.html` has placeholder comments in the contact section for:
- Quote-request form (Netlify Forms → routes to owner's email)
- Google Maps embed

## Reviews (added 2026-08-09)

The Reviews section carries all 26 Google reviews (5.0 overall, every one 5-star), scraped verbatim
from the business's Google listing: https://maps.google.com/?cid=1717557120561337867
- 20 written reviews on the page (first 8 visible, rest behind "Show all"); 6 rating-only reviewers credited in a footer line.
- Full raw data (incl. relative dates + 2 owner responses) preserved in `reviews-data.json`.
- Dates are omitted on the page on purpose — Google only gives relative dates ("a year ago"), which go stale on a static site.

## Facts used (from public listings, 2026-08)

- Phone: (580) 318-2287 · Open 24/7
- **Address conflict — ask the owner:** Yelp says 1717 E Walnut St, Altus OK 73521; Google Business says 2220 N Flamingo Ln, Altus OK 73521 (phone matches on both). The site now shows only "Altus, Oklahoma" until the owner confirms which address (if any) should be public.
- Facebook: https://www.facebook.com/sharkfoundationrepair · Instagram: https://www.instagram.com/shark_foundation_repair_/
- Owner email intentionally **not** displayed on the page (per Daris).
