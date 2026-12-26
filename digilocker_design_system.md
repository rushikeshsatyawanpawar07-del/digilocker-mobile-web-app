---
name: "DigiLocker Mobile UI"
description: "Authentic government digital document wallet design system featuring DigiLocker purple, clean white surfaces, lavender credential accents, and UMANG orange highlights."
---

## Overview

DigiLocker Mobile UI is a clean, trustworthy, citizen-first digital document wallet design system. It pairs DigiLocker's signature royal purple header and splash identity with crisp white document cards, soft lavender promotional banners, light neutral utility tiles, and high-contrast UMANG orange calls to action. The visual language prioritizes clarity, official authenticity, and mobile-first ergonomics without decorative clutter or glassmorphism.

## Colors

The palette anchors on DigiLocker's deep purple (`primary`) for brand headers, splash screens, and active navigation states, paired with pure white (`surface`) and cool light-grey (`surface-muted`) containers for documents and utility tiles.

- **Primary & Primary Deep:** Signature DigiLocker purple used for the splash screen gradient, top app header, and primary action buttons.
- **Lavender Tint:** Soft purple-tinted surface used for the Credentials Wallet promotional banner.
- **UMANG Orange:** Vibrant orange reserved exclusively for UMANG promotional actions and the fixed bottom navigation UMANG button.
- **Neutrals:** High-contrast dark ink (`on-surface`) and muted slate (`on-surface-variant`) on crisp white and light grey surfaces.

```yaml
colors:
  primary: "#5F259F"
  on-primary: "#FFFFFF"
  primary-deep: "#470085"
  on-primary-deep: "#FFFFFF"
  primary-light: "#7841B9"
  on-primary-light: "#FFFFFF"
  lavender-tint: "#F2ECFA"
  on-lavender-tint: "#1E1A22"
  lavender-track: "#9E77D0"
  umang: "#C94400"
  on-umang: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#1E1A22"
  surface-muted: "#F4F5F8"
  on-surface-muted: "#1E1A22"
  surface-subtle: "#F9FAFC"
  on-surface-variant: "#5C5B66"
  outline: "#E2E4EA"
  outline-subtle: "#EEEFF3"
  nav-inactive: "#6E707A"
  success: "#137333"
  on-success: "#FFFFFF"
  warning: "#B06000"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

DigiLocker Mobile UI uses **Libre Franklin** for crisp, authoritative headings and **Source Sans 3** for clean, legible body copy, metadata, and utility labels. **Source Code Pro** is used for masked Aadhaar numbers and credential identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Libre Franklin"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Libre Franklin"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Libre Franklin"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Libre Franklin"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Libre Franklin"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Source Sans 3"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Source Sans 3"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Source Sans 3"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.5px
```

## Layout & Spacing

The application follows a **Mobile-First Fluid Container** (`max-w-[430px]` centered on tablet and desktop viewports, full width on mobile) with a strict 4px/8px spacing rhythm. Horizontal page margins are `16px`, utility grids use a 3-column layout with `12px` gutters, and the page reserves `80px` of bottom padding so content never hides behind the fixed bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 20px
  page-margin: 16px
  nav-height: 68px
```

## Elevation & Depth

Hierarchy relies on clean surface contrast and subtle ambient shadows (`0 2px 10px rgba(30, 26, 34, 0.07)`) on the Aadhaar document card, UMANG promotional banner, and utility grid tiles. The fixed bottom navigation bar uses a soft upward border shadow (`0 -2px 10px rgba(0, 0, 0, 0.06)`). No glassmorphism or heavy drop shadows are used.

## Shapes

Cards, banners, and utility tiles use friendly, modern rounded corners (`12px` to `16px`), while action pills ("See All", "View All Credentials", "Access UMANG") use `full` pill radii and the bottom navigation UMANG button uses a compact `10px` radius.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and understated: `150ms` ease-out for button/card press feedback and tab switching, and a smooth `450ms` ease-out fade transition from the Splash Screen to the Main Homepage after 2.5 seconds.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  splash-exit:
    duration: 450ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Copy is official, concise, and citizen-friendly, matching the exact labels of the DigiLocker mobile application ("Document Wallet to Empower Citizens", "Issued Documents", "Your Credentials Wallet", "Access UMANG in DigiLocker", "DigiLocker Utility", "New in DigiLocker"). Sentence case is used for descriptions and legal notices, while section headings and navigation labels use title case.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
