# Mafioso Coffee — High-Fidelity Design System

**Version:** 1.0 FINAL  
**Status:** Approved visual direction for Stitch AI and implementation  
**Product:** Premium Indonesian specialty green bean e-commerce platform  
**Reference direction:** Mafioso Coffee Stitch project — Cinematic / 3D Syndicate / Omertà visual language  
**Functional source of truth:** `Product Requirements Document (PRD).md`  
**UX/flow source of truth:** `Mafioso_Coffee_Wireframes_PRD_v3_4_FINAL.md`  
**Visual source of truth:** this `design.md`

---

## 1. Purpose

This document defines the single, canonical high-fidelity visual system for Mafioso Coffee. Use it when generating screens in Stitch AI, designing in Figma, or implementing the Next.js frontend.

The goal is to preserve the cinematic, dark, editorial character of the approved Stitch reference while keeping every screen accurate to the Mafioso Coffee PRD.

When documents conflict, use this authority order:

1. PRD for product scope, business rules, user roles, and technical requirements.
2. Wireframe v3.4 for page structure, user flow, content fields, and UI states.
3. `design.md` for colors, typography, composition, components, imagery, and motion.

---

## 2. Product Truth — Non-Negotiable

Mafioso Coffee is a premium Indonesian **specialty green coffee bean supplier** serving B2B and B2C customers.

The website is not primarily:

- A coffee shop website.
- A roasted coffee subscription.
- A café menu.
- A merchandise store.
- A marketplace.
- A multi-vendor platform.

All generated screens must follow these rules:

- Use the brand name **Mafioso Coffee** consistently. Do not use “Mofiloso,” “Mafioso Kopi,” or other variants.
- Product imagery must prioritize green coffee beans, burlap export sacks, farms, farmers, coffee cherries, processing, drying beds, warehouses, cupping, and quality control.
- Product information must describe green bean attributes such as origin, region, farm, producer, process, variety, altitude, harvest, grade, moisture, density, screen size, cup score, tasting notes, stock, price, and minimum order.
- Do not invent claims, certifications, farmer identities, origin data, prices, stock, cup scores, or traceability information.
- Use realistic placeholders when production data is unavailable.
- B2B pricing may use quotation-based presentation. B2C pricing and stock must remain visible.

---

## 3. Creative North Star

> Mafioso Coffee should feel like entering a private Indonesian green coffee house: shadowed, precise, tactile, quietly powerful, and built on traceability.

The experience combines:

- Old-world editorial typography.
- Cinematic product photography.
- Deep forest, espresso-black, earth-brown, parchment, and aged-gold tones.
- Large whitespace and deliberate pacing.
- Fine borders and restrained ornament.
- Modern, frictionless e-commerce behavior beneath the cinematic layer.

Desired adjectives:

```text
Premium · Cinematic · Editorial · Traceable · Indonesian
Tactile · Restrained · Precise · Trustworthy · Rare
```

Avoid:

```text
Generic marketplace · Bright SaaS · Neon · Playful cartoon
Glassmorphism everywhere · Excessive gradients · Heavy rounded cards
Casino luxury · Gangster caricature · Weapons · Crime imagery
Coffee-shop clichés · Roasted-bean-only visuals
```

“Mafioso” is expressed through secrecy, ritual, confidence, hierarchy, and exclusivity—not literal criminal imagery.

---

## 4. Canonical Theme — Omertà Reserve

The approved public-site theme is dark-first. It uses deep olive-black surfaces, parchment text, earth-brown support colors, and controlled gold accents.

### 4.1 Core Brand Palette

| Token | Hex | Usage |
|---|---:|---|
| `brand-forest` | `#141D16` | Primary brand field, hero overlays, active surfaces |
| `brand-ink` | `#15130A` | Main page background |
| `brand-black` | `#100E06` | Deepest surface, footer, cinematic overlays |
| `brand-earth` | `#2B1D14` | Brown supporting panels and editorial accents |
| `brand-gold` | `#C9A86A` | Brand accent, key borders, premium marks |
| `brand-gold-light` | `#E5C281` | High-emphasis text, icon, and focus accent |
| `brand-parchment` | `#E8E2D1` | Primary text on dark backgrounds |
| `brand-sage` | `#BFC9BE` | Secondary primary/action tone |

### 4.2 Semantic Color Tokens

| Token | Hex | Usage |
|---|---:|---|
| `background` | `#15130A` | Default public page background |
| `surface-lowest` | `#100E06` | Footer, image caption overlays, deepest panels |
| `surface-low` | `#1E1C11` | Alternating sections |
| `surface` | `#222015` | Cards, drawers, menus, form panels |
| `surface-high` | `#2C2A1F` | Hovered/selected card and elevated content |
| `surface-highest` | `#373529` | Strong elevation and table header |
| `surface-bright` | `#3C392E` | Highest dark-surface contrast |
| `text-primary` | `#E8E2D1` | Main text |
| `text-secondary` | `#C4C8C1` | Supporting copy and metadata |
| `text-muted` | `#8E928C` | Disabled or low-emphasis labels |
| `outline` | `#8E928C` | Accessible strong border |
| `outline-subtle` | `#444843` | Default card/divider border |
| `secondary` | `#DBC2B3` | Warm neutral detail |
| `secondary-container` | `#554339` | Brown container or chip |
| `success` | `#9FC69E` | Success text/icon |
| `success-container` | `#1D3A25` | Success background |
| `warning` | `#E5C281` | Low-stock and warning emphasis |
| `warning-container` | `#493A19` | Warning background |
| `error` | `#FFB4AB` | Error text/icon |
| `error-container` | `#93000A` | Error background |
| `info` | `#B6C6F2` | Shipment/information state |
| `info-container` | `#304064` | Information background |

### 4.3 Color Application Rules

- Gold is an accent, never the dominant page fill.
- Use gold for one primary focus per viewport: CTA, active filter, price, selected tab, or key editorial line.
- Do not place muted gray text on image backgrounds without a dark overlay.
- Form inputs must have clear borders in default, hover, focus, error, success, and disabled states.
- Stock status must never rely on color alone; always pair color with text and/or icon.
- Use solid surfaces for checkout, account, and admin areas where legibility is more important than cinematic layering.

---

## 5. Typography

### 5.1 Font Families

| Role | Font | Fallback |
|---|---|---|
| Display, hero, editorial headings, quotes | `Libre Caslon Text` | Georgia, serif |
| Body, navigation, forms, buttons | `Hanken Grotesk` | Inter, Arial, sans-serif |
| Labels, origin codes, lot IDs, status metadata | `JetBrains Mono` | ui-monospace, monospace |

### 5.2 Type Scale

| Token | Desktop | Mobile | Line Height | Weight | Usage |
|---|---:|---:|---:|---:|---|
| `display-hero` | `clamp(64px, 7.5vw, 112px)` | `44px` | `0.95–1.02` | 700 | Hero only |
| `display-xl` | `64px` | `36px` | `1.10` | 700 | Major editorial section |
| `heading-lg` | `48px` | `32px` | `1.20` | 700 | Page and section heading |
| `heading-md` | `32px` | `26px` | `1.30` | 600 | Subsection heading |
| `heading-sm` | `24px` | `22px` | `1.35` | 400–600 | Card group heading |
| `body-lg` | `18px` | `17px` | `1.60` | 400 | Introductory copy |
| `body-md` | `16px` | `16px` | `1.60` | 400 | Default body |
| `body-sm` | `14px` | `14px` | `1.50` | 400 | Supporting copy |
| `label` | `12px` | `12px` | `1.00` | 500 | Mono uppercase metadata |
| `caption` | `12px` | `12px` | `1.40` | 400 | Caption and legal text |

### 5.3 Typography Rules

- Hero headlines may use uppercase, but long body text must use sentence case.
- Editorial headings use tight tracking between `-0.02em` and `-0.04em`.
- Mono labels use `0.08em–0.12em` letter spacing and uppercase.
- Keep body copy to approximately 55–75 characters per line.
- Avoid more than two display-serif sizes in the same viewport.
- Price, quantity, form values, and transaction data must prioritize clarity over decorative typography.

---

## 6. Layout System

### 6.1 Grid and Width

```text
Maximum content width: 1440px
Desktop grid: 12 columns
Tablet grid: 8 columns
Mobile grid: 4 columns
Desktop outer margin: 80px
Tablet outer margin: 32px
Mobile outer margin: 24px
Default gutter: 24px
```

Full-bleed cinematic media may extend beyond the content container, but text and controls must align to the grid.

### 6.2 Spacing Scale

Base unit: `8px`.

```text
4px  — micro alignment
8px  — tight stack
12px — compact control gap
16px — component internal padding
24px — default stack / gutter
32px — component group
48px — large component separation
64px — editorial stack
80px — desktop page margin
96px — compact section padding
120px — default desktop section gap
160px — cinematic hero-to-section breathing room
```

Mobile section spacing should generally use `72–96px`; desktop uses `96–160px` depending on narrative importance.

### 6.3 Breakpoints

```text
Mobile:        < 640px
Tablet:        640–1023px
Desktop:       1024–1440px
Large Desktop: > 1440px
```

At exactly `1024px`, use Desktop behavior. At widths above `1440px`, keep text in a centered max-width container while allowing media to remain full bleed.

### 6.4 Shape and Elevation

| Token | Value | Usage |
|---|---:|---|
| `radius-sm` | `4px` | Tags, small inputs, utility controls |
| `radius-md` | `8px` | Inputs, cards, dropdowns |
| `radius-lg` | `12px` | Large card, modal, drawer |
| `radius-pill` | `9999px` | Badge and compact pill CTA only |

Use restrained radius. Large marketplace-style rounded cards are not part of the brand.

Elevation is created primarily through:

- Surface tone changes.
- Fine borders.
- Image overlays.
- Soft shadow: `0 16px 48px rgba(0,0,0,0.28)`.
- Rare gold edge-light, never a glow-heavy neon effect.

---

## 7. Photography and Art Direction

### 7.1 Required Visual Language

- High-end cinematic photography with dramatic side lighting.
- Deep, textured shadows with visible detail.
- Warm earth, dark olive, burlap, parchment, wood, and muted green tones.
- Editorial crop with one strong focal subject.
- Fine grain may be used at very low opacity.
- Realistic Indonesian origin context.

### 7.2 Product Imagery

Use:

- Premium burlap sacks labeled with accurate origin and lot information.
- Unroasted green coffee beans clearly visible.
- Close-ups of bean grading, moisture testing, screen sizing, cupping, and warehouse handling.
- Individual sack portraits and controlled group compositions.

Do not use roasted beans as the main product representation. A cup, roast sample, or cupping setup may appear only as supporting quality-control imagery.

### 7.3 Origin Imagery

Use:

- Indonesian highlands and coffee landscapes.
- Farmers, producers, cooperatives, processing stations, drying beds, and harvest details.
- Documentary authenticity combined with cinematic grading.

Do not fabricate a named farmer, cooperative, certification, or farm relationship.

### 7.4 Image Treatment

```text
Hero overlay: linear-gradient(90deg, rgba(16,14,6,.88), rgba(16,14,6,.35), rgba(16,14,6,.70))
Section overlay: rgba(16,14,6,.36–.62)
Hover zoom: scale 1.00 → 1.03
Image radius: 0–12px depending on composition
Aspect ratios: hero 16:9 or 21:9; product 4:5; editorial 3:2; journal 16:10
```

---

## 8. Iconography and Graphic Language

- Use `Material Symbols Outlined` or an equivalent consistent 1.5px outlined icon set.
- Default icon size: `20px`; compact metadata: `16px`; feature icon: `24–32px`.
- Icons must support labels, not replace critical text.
- Use fine rule lines, origin coordinates, lot codes, harvest labels, and editorial numbering as graphic motifs.
- Use an Indonesia map only when geographically accurate and keyboard accessible.
- Avoid decorative shields, guns, money symbols, playing cards, or literal mafia iconography.

---

## 9. Core Components

### 9.1 Announcement Bar

- Height: `32–40px`.
- Background: `brand-gold` or `surface-lowest` depending on campaign priority.
- Text: Hanken Grotesk `12–13px`, medium.
- Optional CTA uses underlined text or a compact arrow.
- Close button must have a `44×44px` effective target on touch screens.
- Do not use continuous marquee motion by default; if used, stop on hover/focus and disable under reduced motion.

### 9.2 Navbar

- Desktop height: `80px`; mobile: `64px`.
- Transparent over hero, then blurred dark surface, then solid/semi-transparent sticky state.
- Logo uses the wordmark `MAFIOSO COFFEE`.
- Navigation: Shop, Origins, B2B, About, Journal.
- Utility: Search, Account, Cart with realtime count.
- Active state uses gold underline or gold label, not a large filled pill.
- Mobile menu is full-screen, cinematic, keyboard-trapped, and vertically paced.

### 9.3 Buttons

**Primary**

```text
Background: #C9A86A
Text: #15130A
Border: #C9A86A
Height: 48–52px
Padding: 16px 24px
Radius: 4–8px
```

**Secondary**

```text
Background: transparent
Text: #E8E2D1
Border: #8E928C
```

**Tertiary/Text**

```text
Background: transparent
Text: #E5C281
Decoration: arrow or underline
```

Button states:

- Hover: subtle surface shift; arrow moves `4px`.
- Active: scale `0.98`.
- Focus-visible: `2px #E5C281` outline with `3px` offset.
- Disabled: reduced contrast but still readable; cursor and label communicate disabled state.
- Loading: preserve width and label context; prevent duplicate submission.

### 9.4 Product Card

The card must feel like an editorial specimen record, not a marketplace tile.

Required content:

```text
Product image
Availability badge
Origin group + region
Product name
Process
Altitude
Grade
Tasting notes
Price / quotation state
Stock
CTA
```

Visual rules:

- Product image ratio `4:5`.
- Fine `outline-subtle` border.
- Square or lightly rounded corners.
- Mono metadata above or beside the serif product title.
- Price and availability remain visible without hover.
- Hover may reveal arrow/secondary action, but critical actions cannot be hover-only.
- Out-of-stock cards remain visible with disabled purchase CTA and alternative action.

### 9.5 Form Fields

- Persistent labels; never placeholder-only.
- Height: `48–52px`; textarea minimum: `128px`.
- Background: `surface-low` or `surface`.
- Border: `outline-subtle`; hover: `outline`; focus: `brand-gold-light`.
- Inline validation appears directly below the field.
- Required status is announced semantically.
- Multi-step checkout keeps data when validation or payment fails.

### 9.6 Chips, Filters, and Badges

- Use compact geometry with `4–9999px` radius based on meaning.
- Selected filter: gold border/text or controlled gold fill.
- Availability labels: `In Stock`, `Low Stock`, `Out of Stock` with icon + text.
- Do not use color alone to indicate status.

### 9.7 Data Tables

- Use for admin, B2B, inventory, and order operations.
- Header background: `surface-highest`.
- Row background alternates between `surface` and `surface-low` only when needed.
- Use mono text for IDs, quantities, dates, lot numbers, and tracking numbers.
- Preserve column labels on mobile using card rows or horizontal scroll with clear affordance.

### 9.8 Drawer, Modal, and Overlay

- Background: `surface`.
- Border: `outline-subtle`.
- Radius: `8–12px`.
- Backdrop: `rgba(16,14,6,.72)` with limited blur.
- Trap focus; Escape closes when safe; focus returns to the trigger.

### 9.9 Status Timeline

- Use an elegant vertical line with explicit label, timestamp, and note.
- Completed status: gold/sage marker.
- Current status: high-contrast outlined marker.
- Future status: muted marker.
- Order statuses must remain exactly: Order Placed → Payment Confirmed → Processing → Packed → Shipped → In Transit → Delivered.

---

## 10. Page-Level High-Fidelity Direction

### 10.1 Landing Page

Use this exact narrative order:

1. Announcement Bar.
2. Navbar.
3. Hero.
4. Brand Statement.
5. Featured Green Beans.
6. Origin Story.
7. Coffee Process.
8. Traceability.
9. Quality Promise.
10. B2B CTA.
11. Journal.
12. Newsletter.
13. Footer.

**Hero composition**

- Full viewport or near-full viewport.
- Cinematic green-bean sack / origin scene, not roasted coffee.
- Oversized Libre Caslon headline aligned left.
- Mono eyebrow: `INDONESIAN SPECIALTY GREEN COFFEE`.
- Headline direction: concise, confident, premium.
- Supporting copy maximum two to three lines.
- Two CTAs: Explore Green Beans and Wholesale Inquiry.
- Valid origin/lot metadata near the lower grid edge.
- Use a restrained scroll cue.

**Featured Products**

- Four editorial product cards on large desktop, two on tablet, one or horizontal carousel on mobile.
- Alternate product-sack portraits with detail photography.
- Use data from backend/CMS; include loading, error, and empty states.

**Origin Story**

- Split composition with documentary image and large serif text.
- A geographic or altitude label may overlap the image edge.
- CTA routes to Origins.

**Coffee Process**

- Horizontal tabs: Washed, Honey, Natural, Anaerobic, Wet Hulled.
- Selected process reveals description, flavor tendency, recommended use, and related coffees without reload.

**Traceability**

- Editorial timeline: Farm → Harvest → Processing → QC → Mafioso Coffee → Customer/Roaster.
- Never show data that cannot be supported.

### 10.2 Product Listing

- Dark editorial catalog with visible search, sort, and filter system.
- Desktop: filter sidebar + three/four-column grid.
- Mobile: sticky Filter and Sort bar; filter opens bottom sheet.
- Origin groups: West Java, East Java, Sumatra, Bali, Other Origins.
- Filter changes use URL state and skeleton loading.
- Make result count and active filters visible.

### 10.3 Product Detail

- Desktop uses a two-column editorial layout: large gallery left, purchase panel right.
- Purchase information stays readable and may use a sticky panel.
- Below the fold: Coffee Profile, Traceability, Lot/Harvest story, Shipping/packaging, Related Products.
- Use data-sheet precision with mono labels and serif emphasis.
- Request Sample and Request Wholesale Price remain secondary actions.

### 10.4 Cart and Checkout

- Prioritize trust, clarity, and conversion over cinematic decoration.
- Use solid dark surfaces with clear hierarchy and restrained imagery.
- Desktop: form left, sticky summary right.
- Mobile: collapsible order summary and compact progress indicator.
- Six stages: Customer Information → Shipping Address → Shipping Method → Payment → Review → Order Confirmation.
- Show secure checkout cue without making unverifiable security claims.

### 10.5 B2B / Wholesale

- Hero should feel authoritative and operational, not consumer-promotional.
- Combine supply photography, warehouse/logistics context, and precise volume/traceability data.
- Sections: Who We Serve, Benefits, Process, Supply Information, Request Form.
- Dynamic request states: Wholesale Quote, Sample, Bulk Order, Partnership, Supplier Inquiry.
- Lead form uses a calm two-column layout on desktop and one column on mobile.

### 10.6 About, Origins, Processing, and Journal

- Treat these pages like a premium editorial publication.
- Use strong rhythm between large photography, narrow copy columns, maps/data, pull quotes, and related content.
- Journal listing should not resemble a generic blog template.
- Article detail uses a readable body width, strong H2 hierarchy, captions, related stories, and newsletter CTA.

### 10.7 Customer and B2B Accounts

- Preserve the dark visual identity but increase functional density.
- Use a clear sidebar/drawer, status chips, order cards, and data tables.
- Avoid cinematic overlays behind transactional information.
- B2B account highlights account manager, quotes, samples, bulk orders, addresses, and company profile.

### 10.8 Admin

- Admin uses the same type and color family but a more utilitarian layout.
- Persistent sidebar on desktop; drawer on tablet/mobile.
- Tables, filters, metrics, alerts, and forms take priority over photography.
- Do not make every admin panel gold or highly decorative.
- Maintain exact six-role visibility and authorization model from the wireframe/PRD.

---

## 11. Motion System

Motion must feel slow, elegant, cinematic, and restrained.

### 11.1 Timing Tokens

```text
Fast:       150ms
Normal:     300ms
Medium:     500ms
Slow:       800ms
Cinematic: 1200ms
```

### 11.2 Page Load Sequence

```text
0ms    Page background
150ms  Logo and navbar
300ms  Hero image: fade + scale 1.05 → 1.00
450ms  Hero headline: clip reveal
600ms  Description: fade-up
750ms  CTA: fade-up
```

### 11.3 Component Motion

| Component | Motion | Duration |
|---|---|---:|
| Navbar | Transparent → blur → solid/semi-transparent | `300–500ms` |
| Scroll reveal | Opacity + translateY `30px → 0` | `500–800ms` |
| Image reveal | Mask/clip-path expansion | `500–800ms` |
| Product stagger | Consecutive card reveal | `80ms` offset |
| Product hover | Image scale `1 → 1.03`, arrow shift | `150–250ms` |
| Button | Arrow `translateX(4px)`, active `scale(.98)` | `200–300ms` |
| Page transition | Fade out, then fade + slight rise | `300–500ms` |
| Process tab | Crossfade content | `200–350ms` |
| Carousel | Smooth drag/swipe/arrow transition | `250–400ms` |

### 11.4 Premium Motion Features

Permitted when performance remains within PRD targets:

- Subtle hero mouse parallax on desktop only.
- Smooth scrolling that never delays navigation.
- Editorial mask reveal.
- Slow background depth movement.
- Cursor enhancement on fine-pointer devices only; never hide the native cursor when usability is uncertain.
- 3D sack sequence only as progressive enhancement with an optimized static fallback.

### 11.5 Reduced Motion

Under `prefers-reduced-motion: reduce`:

- Disable parallax, scroll-linked drawing, complex masks, looping video animation, and custom cursor effects.
- Replace movement with instant state change or simple opacity transition.
- Do not remove content or interaction feedback.

---

## 12. Responsive Behavior

### Desktop and Large Desktop

- Use asymmetrical editorial layouts and controlled overlap.
- Hero headline may span 6–8 columns.
- Product grids use 3–4 columns.
- Filter and account/admin sidebars remain visible.
- Keep large media crisp and avoid stretching beyond intended crop.

### Tablet

- Use two-column product grids.
- Reduce text/media overlap.
- Collapse admin navigation.
- Product detail may remain two-column only when purchase controls remain readable.

### Mobile

- Preserve the entire narrative, not merely a shrunk desktop layout.
- Stack hero text and media deliberately.
- Use `44×44px` minimum touch targets.
- Use a sticky Add to Cart CTA where it does not cover content.
- Horizontal movement is permitted only for intentional carousels and comparison tables.
- No critical hover-only action.

---

## 13. Accessibility

- Meet WCAG AA contrast for text and interactive controls.
- Use one meaningful `h1` per page where appropriate.
- Maintain a logical heading hierarchy.
- All images require accurate alt text; decorative images use empty alt.
- All form inputs require persistent labels and programmatic error associations.
- All dialogs, drawers, menus, tabs, carousels, and search overlays must support keyboard operation.
- Focus-visible styling must remain obvious on every dark and image surface.
- Return focus to the trigger after closing a modal or drawer.
- Do not communicate error, success, stock, or order status by color alone.
- Video must not autoplay with sound.
- Motion must honor reduced-motion preferences.

---

## 14. Content and Microcopy

Tone:

- Confident, precise, warm, and knowledgeable.
- Premium without sounding arrogant.
- Specific about origin and quality.
- Clear during checkout, errors, and operational states.

Public/editorial copy may use evocative language, but product and transactional copy must remain factual.

Preferred phrases:

```text
Indonesian Specialty Green Coffee
Traceable Lots
Curated Origins
Consistent Supply
Quality Without Compromise
From Origin to Roaster
Request a Sample
Request Wholesale Pricing
```

Avoid unsupported or misleading phrases such as “best coffee in Indonesia,” “direct trade,” “organic,” “award-winning,” or “carbon neutral” unless verified by the company.

---

## 15. Stitch AI Generation Rules

Use these rules in every Stitch prompt:

1. Generate a high-fidelity responsive web screen, not a low-fidelity wireframe.
2. Follow the exact page structure and fields from Wireframe v3.4.
3. Apply the Omertà Reserve design tokens from this file.
4. Use Mafioso Coffee as the only brand spelling.
5. Represent specialty green coffee beans, not roasted-coffee retail.
6. Maintain desktop width at `1440px` or a `1280px` artboard with a `1440px` max-width layout rule.
7. Include desktop and mobile variants for critical customer flows.
8. Show meaningful loading, empty, error, success, disabled, hover, focus, and out-of-stock states where relevant.
9. Preserve accessibility, legibility, and conversion clarity.
10. Do not invent functional pages, product categories, roles, origins, or business claims outside the PRD.

### Master Stitch Prompt

```text
Create a high-fidelity responsive [PAGE NAME] for Mafioso Coffee, a premium
Indonesian specialty green coffee bean supplier serving B2B and B2C customers.

Follow the structure, fields, flow, and states in
Mafioso_Coffee_Wireframes_PRD_v3_4_FINAL.md. Apply the visual system in
design.md exactly.

Visual direction: Omertà Reserve — dark cinematic editorial design using deep
olive-black #15130A and #141D16 surfaces, parchment #E8E2D1 text, restrained
aged-gold #C9A86A/#E5C281 accents, earth-brown #2B1D14 details, Libre Caslon
Text display typography, Hanken Grotesk body typography, and JetBrains Mono
metadata labels. Use generous whitespace, fine borders, precise grid alignment,
cinematic Indonesian origin and green-bean imagery, lightly rounded corners,
and restrained premium motion cues.

Do not design a coffee shop, roasted-coffee store, café menu, or generic
marketplace. Do not use literal mafia/crime imagery. Use the brand name
Mafioso Coffee consistently. Do not fabricate traceability facts, prices,
stock, certifications, farmers, or quality claims.

Make the screen implementation-ready for Next.js + Tailwind CSS, accessible,
responsive, and consistent with the complete Mafioso Coffee system.
```

---

## 16. High-Fidelity Delivery Checklist

Before approving a Stitch-generated screen, confirm:

- [ ] Brand name is Mafioso Coffee.
- [ ] Screen sells/communicates specialty green coffee beans correctly.
- [ ] Structure and fields match Wireframe v3.4.
- [ ] Omertà Reserve palette is used consistently.
- [ ] Libre Caslon Text, Hanken Grotesk, and JetBrains Mono roles are correct.
- [ ] Spacing follows the 8px system and editorial grid.
- [ ] Gold is restrained and used as an accent.
- [ ] Product imagery shows green-bean context.
- [ ] Price, stock, CTA, and product facts remain readable.
- [ ] All required states are represented.
- [ ] Desktop, tablet, and mobile behavior is defined.
- [ ] Keyboard, focus, contrast, labels, and alt-text requirements are addressed.
- [ ] Motion matches the defined duration and reduced-motion rules.
- [ ] No unsupported claims or fabricated traceability data appear.
- [ ] Checkout/account/admin screens prioritize clarity over cinematic decoration.

---

## 17. Final Direction

The approved high-fidelity system is the cinematic **Omertà Reserve** direction: deep olive-black surfaces, aged gold restraint, editorial serif typography, cinematic Indonesian green-coffee photography, precise metadata, and slow purposeful motion.

The reference Stitch project provides the mood and visual language. The PRD and Wireframe v3.4 provide the product truth. Every new screen must preserve both.

