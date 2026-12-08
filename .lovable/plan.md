# TGM Groundworks & Landscaping — premium one-page site

## Goal
A single, corporate-grade landing page for TGM (St Asaph, North Wales) following the brief exactly: Onyx/Limestone alternating sections, bronze accent, Archivo wide two-weight headlines, IBM Plex Mono labels, slow deliberate motion.

## Sections (in order)
0. Header — transparent over hero, Onyx on scroll, logo + name, links, bronze-outlined quote button; full-screen mobile menu.
1. Hero — crossfading Ken Burns slideshow (t-03, t-01, t-04), animated bronze diagonal wash, H1 "North Wales Coast. / Built to last.", two buttons, "[ PAVING THE WAY ]" + scroll cue.
2. Statement + stats (Limestone) — count-up 6 / 8+ / 1, auto-advancing 4-image strip with Prev/Next.
3. Giant outlined "100%" (Onyx) with label.
4. Case studies slider (Limestone) — 5 projects, thumbnails, key facts, 01/05 counter, full-screen gallery, before/after drag slider in 03 and 04; swipeable on mobile.
5. Services (Onyx) — 3x2 tall image cards, hover zoom, bronze underline, 3 bullets.
6. Process (Limestone) — horizontal timeline with scroll-filled bronze line.
7. Areas map (Onyx) — numbered town list + Leaflet dark map, bronze pins, pulsing St Asaph pin with radius, linked hover, no scroll-zoom.
8. Reviews (Limestone) — quote carousel with 3 marked placeholders + Google review link placeholder.
9. Quote (Onyx) — form (name, phone, email, town, project type, budget, message, photo) + contact details, hours Mon–Sat.
10. Oversized footer — large bronze outline logo mark, 3 columns, bottom bar.
Mobile sticky bar: Call | WhatsApp | Quote.

## Photos
All 15 uploaded photos and the logo are stored as project assets and used exactly where the brief places them. The extra front-before.jpg is kept in reserve (not placed, since the brief doesn't mention it). The logo also becomes the browser-tab icon.

## Quote form delivery
Submissions saved in Lovable Cloud (with photo storage) and emailed to tgmgroundworks96@gmail.com.

## Technical details
- TanStack Start route `/` composed of section components in `src/components/site/`.
- Tokens in `src/styles.css` (oklch versions of the five brand colours), fonts via Google Fonts link in root head.
- Motion: IntersectionObserver-driven reveals/count-ups, CSS keyframes; all disabled under prefers-reduced-motion.
- Leaflet loaded client-only (SSR-safe dynamic import), CartoDB Dark Matter tiles.
- Head: given title/meta description, LocalBusiness/HomeAndConstructionBusiness JSON-LD, preload first hero image; lazy-load others.
- Cloud: `quote_requests` table (insert-only for visitors), private bucket for photos, owner email notification.
