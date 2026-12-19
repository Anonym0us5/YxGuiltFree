# Y × GuiltFree — homepage concept

An independent, interactive homepage concept for Y × GuiltFree (Creek Walk, DHA Phase 8, Karachi).
This is a pitch prototype. It is **not** an official or commissioned website, and it is marked
`noindex, nofollow` (meta tag and `X-Robots-Tag` header) so search engines will not list it.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000  (development)

npm run build        # production build
npm start            # http://localhost:3000  (serves the production build)
npm run typecheck    # TypeScript check only
```

Requires Node 18.18 or newer. Fonts load from Google Fonts at build time, so the build needs internet access.

Add `?lite` to the URL (for example `http://localhost:3000/?lite`) to preview the non-WebGL fallback
for the cup collection.

## What's on the page

| Section | What it does |
| --- | --- |
| Opening | 1.5s Y-mark reveal with a swinging charm. Click or press any key to skip. Shown once per browser session; skipped with reduced motion; a 3s failsafe removes it if scripts fail. |
| Navigation | Blends into the hero, turns into a compact cream bar after scrolling, highlights the current section. On tablets and phones: a quick **Menu** button plus a full-screen menu (Escape closes it, focus is trapped, scroll position is restored). |
| Hero | "Y NOT?" set like the logo (orange, ink outline, hard shadow) beside the brand's real drinks reel in an arch, a print of the real Y charms, cobalt and pink blobs from the logo art, and the wavy checkerboard floor. Tap the hanging brush-y charm for a conversation starter (Ask another, Escape to close). |
| What's your mood? | Bold / Sweet / Unexpected scenes (cobalt, pink, lime) built from real drink photos: the main photo wipes up through an arch, a side print flips in. Click, swipe, arrow keys or prev/next. Nothing moves on its own. |
| Barista film | The brand's pour-over footage in a frame that opens from a pill as you scroll. |
| Menu highlights | Full-screen overlay reachable in one click from the hero, nav, showcase and food section. Filters by category. Shows prices only when a price is set in the content file. |
| Signature food | Zaki's Baingan Fries editorial with a monumental "FRIES" word behind the tray. On desktop the section pins briefly while the crop changes. |
| Which Y are you? | Eight concept cups in a 3D ring (drag, arrows, keyboard, dots). Phones, reduced motion and devices without WebGL get a CSS carousel instead. |
| Conversation charm | Tap the charm to flip it. Another question, Copy question, and Share (native share sheet where available, otherwise copies to the clipboard). Status messages only appear when the action actually worked. |
| Social café | Real prints: the karaoke clip, the basement house-rules and "Love, Y" signs, a drink. The copy only uses facts printed on the brand's own signs (games, arcade, PlayStation, pool, karaoke). |
| Catering | Night-time section with the real footage of Y's coffee station at a wedding opening through an arch, plus two stills. **Plan your event** opens a validated inquiry drawer that builds a preview you can copy. Nothing is sent anywhere. |
| Our story | Arched portrait of Yashma Gill (supplied from the brand's Instagram) beside proposed brand copy (not a quotation). |
| Life at Y | Editorial grid of real photos (no scroll pinning) with a lightbox: arrows, swipe, Escape. |
| Visit | The brand's logo artwork as a framed print, address, Google Maps search link, Instagram, event shortcut. Hours and phone appear only when filled in. |
| Footer | "Y NOT?", links, back to top, concept disclaimer. |

## Where to edit content

All business content lives in `src/content/`. The interface reads from these files, so official
details can be added without touching components.

| File | Contains |
| --- | --- |
| `src/content/brand.ts` | Name, tagline, address, Google Maps link, Instagram links, **hours / phone / email / WhatsApp (all `null` until verified)**, footer note, creator credit, nav links. |
| `src/content/products.ts` | Menu categories and products (`Product` model: name, category, description, image, `price`, `currency` = PKR, ingredients, `featured`, `verified`, `available`). Only `verified && available` items appear in the menu. Set `price` to a number to show it. |
| `src/content/cupDesigns.ts` | The eight cup designs: colours, pattern, persona line. Replace with real artwork details when supplied. |
| `src/content/conversationPrompts.ts` | Questions shown on the charm (13). They are dealt in a random order per visit with no repeats until all have been shown. |
| `src/content/events.ts` | Inquiry form options: event types, drinks, guest ranges, catering promises. |
| `src/content/media.ts` | Every real photo and video (path, alt text, size, poster). Swap files in `public/media/` or edit captions here. |
| `src/content/moods.ts` | The three mood scenes: question, headline, line, colours, which photos, which menu tab the button opens. |
| `src/content/gallery.ts` | Gallery frames: title, which `media` entry, frame shape. |

Products still carry an `image` field (currently `null`, so the menu uses illustrations). Point it at a
file in `public/` to use a photograph instead.

### Connecting the inquiry form later

`src/components/ui/EventInquiry.tsx` builds the message in the `message` constant. To send it for real, add the
approved channel (WhatsApp link from `brand.whatsapp`, an email endpoint, or a CRM) in the
preview step. Until then the drawer says plainly that nothing has been sent.

## Concept and placeholder assets needing brand approval

**Real brand media.** The photos and videos in `public/media/` were supplied from Y × GuiltFree's public
Instagram (@yxguiltfree) and are stored locally (nothing is hotlinked). They are fine for a private pitch;
**confirm usage rights with the brand before any public launch.** Captions describe only what is visible and
never name drinks the brand hasn't named.

**Logo.** The brush-script "y" (`Y_PATH` in `src/components/art/YMark.tsx`) was traced from the brand's own
published artwork, and the header lockup (`Wordmark.tsx`) follows their y × GUILT FREE arrangement. It is
an interim vector: replace it with the official logo file when supplied. The palette (orange, hot pink,
cobalt, cream, ink, checkerboard) comes from the brand's logo illustration.

Still original or concept work:

- **Fries photos** (`public/media/fries-main.webp`, `fries-top.webp`): Unsplash photos (Matthew Reyes, Sama Hosseini; Unsplash License, no attribution required). They show fries generally, not Zaki's Baingan Fries specifically: replace with Y's own photos before launch.
- **Menu overlay art**: original illustrations.
- **The eight cup designs** and personas: proposed artwork, not replicas of the real packaging. The section says so on the page ("Eight concept designs proposed for a collectible cup series").
- **Conversation prompts**: written for the website; not the messages printed on the real charms.
- **Unused illustrations** (`WeddingScene.tsx`, `Scenes.tsx`) remain in the repo but are no longer on the page.
- **Hero charm questions**: drawn from the same concept prompts as the cup section.
- **Founder photo** (`public/media/founder.webp`): supplied from the brand's Instagram; confirm usage with the brand before launch. The paragraph beside it is proposed brand copy, not a quote.
- **Hero cutout** (`public/media/hero-latte.webp`): Y's iced latte cut out of a frame from the brand's own drinks reel.
- **Concept: Iced Latte** in `products.ts` is marked `verified: false` and is excluded from the menu.
- **Menu**: only the three publicly mentioned items (Specialty Coffee, Strawberry Matcha, Zaki's Baingan Fries) are shown, without prices.
- **Inquiry categories and drink options**: proposed, subject to the brand's actual catering services.
- **Hours, phone, email, WhatsApp**: intentionally empty.
- **Maps link**: a Google Maps search for the business name and area, not a confirmed listing.

## Project layout

```
src/app/            layout (fonts, metadata, intro script), page, globals.css (design system)
src/components/
  layout/           Header, MobileNavigation, Footer, Wordmark
  sections/         Hero, ProductShowcase, SignatureFood, CupCollection, ConversationCharm,
                    CafeExperience, EventCatering, FounderStory, LifestyleGallery, VisitSection
  ui/               UIProvider, AnimatedButton, Intro, MenuOverlay, EventInquiry, GalleryLightbox, ProductArt
  art/              SVG illustrations (YMark, YCup, MatchaCup, Fries, Scenes)
  three/            CupCarousel3D (React Three Fiber), cupTexture (canvas-drawn cup wraps)
src/content/        editable business content
src/hooks/          useReducedMotion / usePerformanceMode, useGsap (ScrollTrigger lifecycle), useModal
scripts/            shots.mjs (screenshots), interact.mjs (interaction tests)
docs/screenshots/   captured screenshots
```

Stack: Next.js 15 (App Router), React 19, TypeScript, GSAP + ScrollTrigger, Three.js / React Three Fiber
(cup collection only, loaded on demand), lucide-react, Playwright for testing. Native scrolling throughout.

## Testing

With the production server running on port 3000:

```bash
node scripts/interact.mjs                      # 56 interaction checks
node scripts/shots.mjs desk 1440 900           # screenshots of every section
node scripts/shots.mjs mob 390 844 top cups    # specific viewport and sections
```

Last run (2026-12-19):

- `tsc --noEmit`: no errors
- `next build`: success; homepage 74.8 kB, 177 kB first-load JS, statically prerendered
- `interact.mjs`: 56/56 passed. Covers intro once-per-session, hero charm question/another/Escape, menu overlay open/filter/Escape/focus restore,
  showcase buttons/tabs/keys, 3D cup arrows and drag, charm flip/another/copy/share fallback, inquiry validation,
  preview and copy, lightbox keys/Escape, Maps and Instagram links, no dummy or broken anchors, back to top,
  refresh mid-page, no horizontal overflow (desktop and 390px), mobile nav and scroll restore, CSS carousel on
  mobile, reduced motion (no intro, no pinning, content visible), `?lite` fallback, noindex meta, clean console.
- Screenshots reviewed at 1920×1080, 1440×900, 1366×768, 1024×768, 390×844 and 375×812 (`docs/screenshots/`).
  The first iteration is kept in `docs/screenshots/v1/` for before/after comparison.

Known limits:

- Performance targets (LCP, CLS, INP) have not been measured with Lighthouse on real devices yet.
- The 3D collection was tested in headless Chromium with software WebGL; check it on a real phone/tablet
  and in Safari before presenting.
- Touch swipe was verified by layout and code path, not with a physical device.
