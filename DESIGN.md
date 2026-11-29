---
name: Bennowo
description: A hobby developer's own corner of the web, plus a sub-site per app that wears that app's look.
colors:
  cream: "#fffaf6"
  surface: "#ffffff"
  border-blush: "#f1dfd1"
  ink-cocoa: "#2b1d16"
  muted-clay: "#7a6458"
  rust: "#ad4824"
  on-rust: "#ffffff"
  rust-soft: "rgba(238, 125, 82, 0.14)"
  glow-peach: "#ffe3cc"
  glow-coral: "#ee7d52"
  app-tuna-on-cream: "#c2410c"
  app-trackstar-on-cream: "#a15c07"
  tuna-paper: "#ece3d2"
  tuna-raised: "#e1d6c2"
  tuna-ink: "#1c1c1e"
  tuna-muted: "#5f584d"
  tuna-tick: "#bdb2a0"
  tuna-line: "rgba(28, 28, 30, 0.1)"
  tuna-orange: "#d9500a"
  tuna-orange-deep: "#ad3a0a"
  tuna-in-tune: "#1d6b2e"
  studio-canvas: "#141416"
  studio-raised: "#222226"
  studio-ink: "#f4f4f5"
  studio-muted: "#9b9ba3"
  studio-blue: "#1f6fe5"
  studio-blue-text: "#5b9bff"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(88px, 18vw, 96px)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(44px, 9vw, 72px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(22px, 3.2vw, 30px)"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  tuna-wordmark:
    fontFamily: "Fredoka, ui-rounded, SF Pro Rounded, Nunito, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.01em"
  tuna-display:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 7vw, 5.4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  tuna-note:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 9vw, 6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  tuna-headline:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  tuna-tagline:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  tuna-body:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  tuna-label:
    fontFamily: "ui-rounded, SF Pro Rounded, Nunito, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  pill: "999px"
  card: "16px"
  tile: "14px"
  app-chip-icon: "11px"
  small: "8px"
  tuna-icon: "22px"
  tuna-control: "14px"
spacing:
  page-top: "140px"
  page-bottom: "80px"
  gutter: "24px"
  measure: "860px"
  form-measure: "640px"
  tuna-wrap: "1120px"
  tuna-section: "96px"
  tuna-section-mobile: "64px"
components:
  nav-pill:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "6px"
  nav-link:
    textColor: "{colors.muted-clay}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  nav-link-current:
    backgroundColor: "{colors.rust-soft}"
    textColor: "{colors.ink-cocoa}"
  button-primary:
    backgroundColor: "{colors.rust}"
    textColor: "{colors.on-rust}"
    rounded: "{rounded.pill}"
    padding: "13px 28px"
  chip-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted-clay}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  chip-choice-selected:
    backgroundColor: "{colors.rust}"
    textColor: "{colors.on-rust}"
  textarea:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-cocoa}"
    rounded: "{rounded.card}"
    padding: "16px 18px"
  social-tile:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.tile}"
    size: "48px"
  project-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  tuna-store-badge:
    backgroundColor: "{colors.tuna-ink}"
    textColor: "{colors.tuna-paper}"
    rounded: "{rounded.tuna-control}"
    padding: "11px 22px 11px 18px"
  tuna-button-ghost:
    textColor: "{colors.tuna-muted}"
    rounded: "{rounded.tuna-control}"
    padding: "13px 20px"
  tuna-button-ghost-hover:
    backgroundColor: "{colors.tuna-raised}"
    textColor: "{colors.tuna-ink}"
  tuna-lang-current:
    backgroundColor: "{colors.tuna-orange}"
    textColor: "{colors.tuna-paper}"
    rounded: "{rounded.small}"
    padding: "6px 8px"
---

# Design System: Bennowo

## Overview

**Creative North Star: "Benno's Corner, and Each App's Own Room"**

The site has two kinds of visual world and keeps them apart on purpose. The portfolio itself (home, about, projects, 404, and the shared feedback and imprint pages) is warm and personal: a cream ground lit by two soft peach-and-coral glows in the corners, Inter set heavy and tight, one rust accent, a floating frosted pill for navigation, and small springy jokes (letters that hop, avatars that spin, project cards that tilt like stickers). It reads like a person, not a template.

Each app under `/apps/<app>/` instead wears its own app's world, so a visitor arriving from the App Store or from inside the app recognises it at once. Tuna is the app's Paper theme (a warm cream, flat: no grain, no glow) with the icon's orange, a rounded face, thin round-capped tick marks as its line language, and the app's own needle gauge running live as the hero. TrackStar (`public/apps/trackstar/trackstar.css`) is the precedent: black, amber glow, frosted panels, ui-rounded headings. Screenshot Studio is the editor's dotted canvas (dark grey, faint dot grid) with the icon's blue and the system font. All three share one floating header (`/css/app-bar.css`, see Navigation), each in its own colours. App sub-sites link back to the portfolio but do not borrow its palette, and the portfolio never borrows theirs, except through the one controlled bridge described under Colors.

Both worlds share the same plumbing: one static HTML file per page, English in the HTML, other languages in an inline `window.I18N` dictionary applied by `public/scripts/i18n.js`, with a small language select (EN / DE / …) that keeps the rest of the query string.

**Key Characteristics:**
- Two worlds: warm cream portfolio; per-app dark worlds under `/apps/<app>/`.
- One accent per world: rust on cream; orange on paper; blue on the Studio canvas (plus green reserved for "in tune").
- Heavy, tightly tracked headings (800-900, about -0.03em to -0.04em) in both worlds.
- Soft, diffuse depth; nothing hard-edged.
- Springy motion on the portfolio (overshooting cubic-bezier), calm ease-out in Tuna; all motion off under reduced motion.
- Self-hosted fonts on pages linked from the apps, so those pages contact no third party.

## Colors

The portfolio is warm cream and cocoa with a single rust voice; Tuna is warm paper with a single orange voice and a green that means only one thing.

### Primary
- **Rust** (rust): the portfolio's one accent. Focus rings, the primary pill button (Zap, Send), the hovered hop-letter, list bullets, the typing caret, links on the imprint.
- **Tuna Orange** (tuna-orange): Tuna's accent (the deeper tuna-orange-deep carries white text on buttons and colours small links). The needle, the lit approach tick, lit chevrons, the tagline, feature line icons, the current language, legal-page links, text selection (at 35%).

### Secondary
- **In-Tune Green** (tuna-in-tune): Tuna only, and only for the in-tune state: needle, zero tick, note letter, cents caption, and the one-ring "thump" when the string lands.

### Tertiary
- **App Accents On Cream** (app-tuna-on-cream, app-trackstar-on-cream): the bridge between worlds. On `/feedback?app=` and `/imprint?app=` the app's icon and name go on top and the page's accent (`--app`) switches to a darkened version of that app's hue, dark enough to carry white text on cream. The app's native accent (tuna-orange, TrackStar's amber) is never used on cream directly.

### Neutral
- **Cream** (cream): portfolio page ground, under two radial glows of **Glow Peach** (glow-peach, at 70%) top-left and **Glow Coral** (glow-coral, at 22%) top-right.
- **White Surface** (surface): cards, tiles, chips, textarea; the nav at 75% over a 12px blur.
- **Blush Border** (border-blush): every 1px hairline on cream, list dividers included.
- **Cocoa Ink** (ink-cocoa): text and headings.
- **Muted Clay** (muted-clay): secondary text, idle nav links, footer.
- **Rust Wash** (rust-soft): current nav item and current language background, underline under the highlighted word on home.
- **Paper** (tuna-paper): Tuna ground, the app's Paper theme (`Theme.swift`) deepened to a warm cream so it never reads as white. Flat: no grain, no glow.
- **Raised Paper** (tuna-raised): ghost-button hover, language select, screenshot placeholder.
- **Tuna Ink / Muted / Tick** (tuna-ink, tuna-muted, tuna-tick): text, secondary text, idle tick marks and chevrons.
- **Hairline** (tuna-line): dividers, footer rule, outline of the "soon" store badge and screenshot frames.

### Named Rules
**The One Voice Rule.** Each world has exactly one accent hue. Rust on cream, orange on paper, blue on the Studio canvas. Don't introduce a second decorative accent in either.

**The Green Means Tuned Rule.** In Tuna, tuna-in-tune appears only when the note is in tune. Never as a success colour, a badge, or decoration.

**The Bridge Rule.** When a portfolio page speaks for an app (`?app=`), it keeps the portfolio's cream world and swaps only the accent, using the app's on-cream variant. The app's own dark world stays in `/apps/<app>/`.

## Typography

**Portfolio Font:** Inter (system-ui, -apple-system, sans-serif fallback). Self-hosted from `public/fonts/` (400-800) on feedback and imprint.
**Tuna Wordmark:** Fredoka 700 (self-hosted), only where the name "Tuna" is shown: hero title and header brand.
**Tuna Font:** ui-rounded / SF Pro Rounded, the app's own face, with self-hosted Nunito (400-800, `public/apps/tuna/fonts/`) everywhere else, then system-ui.

**Character:** Inter set heavy and tight gives the portfolio a confident, friendly shout; the rounded face makes Tuna feel like the iOS app it advertises.

### Hierarchy
- **Display** (display): home name and page titles, split into hopping letters.
- **Headline** (headline): titles on the shared feedback and imprint pages.
- **Title** (title): about lead; ticket-list items sit near it (600, clamp 19-24px).
- **Body** (body): about notes, imprint address; the textarea uses 16px/1.55. Subtitles are muted clamp(18px, 2.4vw, 22px).
- **Label** (label): nav links; footer 13px muted; section labels like the TV label 15px/600 muted.
- **Tuna Display** (tuna-display): the app name in the hero. Legal pages use clamp(2.4rem, 6vw, 3.6rem).
- **Tuna Note** (tuna-note): the gauge's note letter, octave as a 0.26em muted subscript.
- **Tuna Headline** (tuna-headline): section titles, balanced.
- **Tuna Tagline** (tuna-tagline): the one-line pitch, in orange.
- **Tuna Body** (tuna-body): lede at 1.12rem capped at 34ch; feature text at 52ch; legal text at 68ch.
- **Tuna Label** (tuna-label): language switcher. The cents caption is 1.15rem/600 with tabular numerals.

### Named Rules
**The Heavy-and-Tight Rule.** Headings are 700-900 with negative tracking (-0.02em to -0.04em) in both worlds. Body never goes below 400 and never gets negative tracking.

**The App's Own Face Rule.** An app sub-site uses its app's typeface. Tuna self-hosts its fallback so the page never fetches a font from a third party.

## Layout

Portfolio pages are a single centred column: `.page` at measure (860px) with page-top / gutter / page-bottom padding (120px / 20px / 60px under 768px) so content clears the fixed nav. Feedback and imprint narrow to form-measure (640px). Home is a full-viewport centred stage up to 880px. Projects is an auto-fill grid of `minmax(320px, 1fr)` cards with a 28px gap inside a 1180px container.

Tuna uses a `min(1120px, 100% - 40px)` wrap. The hero is a two-column grid (0.9fr text / 1.1fr gauge, 48px gap) filling the first viewport; at 860px it stacks with the gauge below the pitch, and at 520px the pitch tightens so the gauge's readout still makes the first screen. Sections are spaced at tuna-section (tuna-section-mobile under 860px). The three screenshots sit in a three-column grid with the middle one dropped 40px; on mobile they become a horizontal snap-scroller at 72% width each. Features are a 0.8fr / 1.2fr split: headline left, a divided list of 52px line icons and text right.

Breakpoints in use: 768px (portfolio), 860px and 520px (Tuna).

## Elevation & Depth

Both worlds use soft, diffuse, ambient shadows and glows; nothing is offset or hard-edged. The portfolio has one shared shadow token used on the nav, avatars, chip-icons and the textarea, and shows it on project cards only on hover. Tuna is otherwise flat on paper, with depth coming from deep drop shadows under the icon and phone screenshots.

### Shadow Vocabulary
- **Portfolio ambient** (`box-shadow: 0 1px 2px rgba(43, 29, 22, 0.04), 0 8px 24px rgba(43, 29, 22, 0.07)`): nav pill, avatars, app-chip icon, textarea, hovered project cards.
- **Send lift** (`box-shadow: 0 6px 16px -8px rgba(43, 29, 22, 0.45)`): the feedback Send button.
- **Tuna icon drop** (`box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.8)`): hero app icon.
- **Tuna device** (`box-shadow: 0 0 0 1px rgba(242,244,248,0.09), 0 30px 60px -30px rgba(0, 0, 0, 0.9)`): phone screenshots.

### Named Rules
**The Glow, Not Gradient Rule.** Page backgrounds carry one or two large, low-opacity radial glows in the world's accent family, fixed at the top corners. Never a full-bleed linear gradient behind content. An app world may add one quiet texture from its app: Screenshot Studio's dot grid. Tuna has neither glow nor texture.

## Shapes

Generously round. On the portfolio: pills (999px) for nav, nav links, buttons and choice chips; 16px for cards and the textarea; 14px for social tiles; 50% for avatars and bullets; 8px for small language links. Hairlines are 1px blush. In Tuna: 22px icon (14px on phones), 14px store badge and ghost button, 8px language links, screenshot corners at clamp(22px, 3.4vw, 40px), 6px-rounded focus rings. Tuna's line language is thin round-capped strokes: tick marks (2px, major 3px), needle (4px), chevrons and feature icons (2.5-3.5px), all with `stroke-linecap: round`.

## Components

### Buttons
- **Shape:** full pill (999px) on the portfolio; 14px on Tuna.
- **Primary (portfolio):** rust fill, white 600 text, 10px 22px (Zap) or 13px 28px (Send). Hover brightens or lifts 1px; active scales to 0.96. On `?app=` pages the fill is the app's on-cream accent.
- **Store badge (Tuna):** ink fill, paper text, Apple glyph plus a two-line label. While the App Store ID is a placeholder it renders as the "soon" variant: transparent with a hairline inset ring, never a dead link.
- **Ghost (Tuna):** muted text, no fill; hover raises to the raised-paper fill and ink text.

### Chips
- **Style:** feedback type choices are white pills with a blush border, muted 600 text and a 16px round-capped line icon.
- **State:** selected fills with the page accent and white text; focus shows a 2px accent ring at a 3px offset.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** white surface on cream.
- **Shadow Strategy:** flat at rest; ambient shadow and a 40%-rust border only on hover.
- **Border:** 1px blush.
- **Behaviour:** on hover-capable devices the card lifts 6px and tilts 1.2deg, alternating direction, on a springy curve.

### Inputs / Fields
- **Style:** white textarea, 1px blush border, 16px radius, ambient shadow, 16px/1.55 Inter, muted placeholder.
- **Focus:** 2px accent outline at a 2px offset.
- **Error:** status text in a dark rust under the row (see the not-canonized note: it is a literal, not a token).

### Navigation
- **Portfolio:** a fixed, centred, frosted pill 16px from the top: white at 75% over a 12px blur, blush border, ambient shadow. Links are muted 14px/500 pills; hover goes to ink; current page gets the rust wash.
- **App header (all app sub-sites):** `/css/app-bar.css` + `/scripts/app-bar.js`. A fixed pill 12px from the top, as wide as the content: barely tinted with a faint inset ring at the top of the page, frosted (20px blur, 62% tint, soft drop) once the page scrolls. Left: icon (24px) and app name. Right: muted links (language, "bennowo.de"; `.wide-only` ones hide under 520px) and one pill button in the app's accent (Download / App Store), or its outlined `.soon` state when there's no store listing. Each app sets `--bar-tint`, `--bar-muted`, `--bar-accent`, `--bar-on-accent`; content below starts about 96px down to clear it.
- **Language switcher (both):** generated by `i18n.js` from the page's dictionary; carries `?app=` and other params along.

### Live Needle Gauge (Tuna signature)
The hero is a button containing the app's needle gauge as inline SVG: a 21-tick arc (majors every fifth), a 4px orange needle on an ink hub, chevrons either side of the note letter, a cents caption and a hint. It loops a pluck settling into tune; tapping plucks the next string. The tick the needle passes lights orange; on landing the needle, zero tick, note and caption turn green and one green ring expands from the hub (0.9s ease-out). Transitions use `cubic-bezier(0.16, 1, 0.3, 1)`.

### Hop Letters (portfolio signature)
Big headings are split into letters by `hop.js`; each letter hops up 0.18em with a -6deg tilt and turns rust on hover, on a springy `cubic-bezier(0.3, 1.8, 0.5, 1)`.

## Do's and Don'ts

### Do:
- **Do** keep one accent per world: rust (rust) on cream, orange (tuna-orange) on paper, blue (studio-blue) on the Studio canvas.
- **Do** give every new app its own sub-site under `/apps/<app>/` in that app's own colours and face, linked back to `/projects`, with TrackStar and Tuna as precedent.
- **Do** put the app's icon, name and on-cream accent on top of shared portfolio pages through `?app=`, and keep the cream world underneath.
- **Do** self-host fonts on every page an app or privacy policy links to.
- **Do** write pages in English in the HTML and translate through an inline `window.I18N` dictionary and `i18n.js`.
- **Do** use round-capped strokes for Tuna's lines and icons.
- **Do** switch all transitions and animations off under `prefers-reduced-motion`.

### Don't:
- **Don't** use tuna-in-tune for anything except the in-tune state.
- **Don't** put an app's native accent (tuna-orange, TrackStar amber) on cream as text or behind white text; use its on-cream variant.
- **Don't** bring the portfolio's cream ground or rust accent into an app sub-site, or an app's dark ground into the portfolio. (Sub-sites use the shared app header in their own colours.)
- **Don't** link the App Store badge to a placeholder ID; keep the "soon" variant until the ID exists.
- **Don't** use hard offset shadows; depth is soft and ambient in both worlds.
