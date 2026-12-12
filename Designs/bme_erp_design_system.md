---
name: "BME ERP Design System"
description: "Clean, dense, calm light-mode design system for BME's internal pharmaceutical ERP, with RTL Arabic default and English LTR parity."
---

# BME ERP Design System

## Overview

BME ERP is an internal enterprise resource planning platform for BME ("Healthcare Every day"), a pharmaceutical company. It is a daily work tool used by sales representatives, warehouse staff, accountants, HR, and management across desktop and mobile.

The visual direction is **Corporate / Modern**: clean, dense, professional, and calm. Every screen prioritizes scannability, generous breathing room around key focal points, and strict visual restraint. The interface defaults to **RTL Arabic** (`dir="rtl"`) with full **LTR English** mirroring (`dir="ltr"`), keeping numbers, codes, and version identifiers in LTR with tabular figures.

### Brand Identity

- **Logo**: `uploads/logo-6aea43.png` — BME wordmark with a geometric deep navy (`#01224B`) and bright blue (`#1F9CF8`) monogram and the tagline `"Healthcare Every day"`.
- **Logo sizing**: `32px` in sidebar headers, `96px` on login cards, `120px` on the splash screen, and on printed document headers. Square aspect ratio on a light ground.
- **Logo rules**: Never recolor, stretch, distort, or place the logo on a dark or busy photographic background.

### Do's and Don'ts

- **Do**: Use light mode (`#F7F7F7` page ground, `#FFFFFF` card surfaces), `1px` hairline borders (`#E4E7EB`), `2px` accent blue focus rings (`#1F9CF8`), `44px` minimum touch targets on mobile, and WCAG AA contrast.
- **Do**: Support full RTL Arabic default and an English LTR toggle; keep numbers, currency, and version codes LTR (`tabular-nums`).
- **Don't**: Use purple or multicolor gradients, glassmorphism (`backdrop-blur`), heavy drop shadows (nothing heavier than 8% opacity), decorative illustrations, photos of people, emoji as icons, or more than two font families (`IBM Plex Sans Arabic` and `Inter`).

## Colors

The palette pairs deep navy (`#01224B`) for primary actions, navigation, and authoritative headings with bright accent blue (`#1F9CF8`) for active indicators, progress bars, focus rings, and links, set against a calm neutral light gray ground (`#F7F7F7`) and crisp white surfaces (`#FFFFFF`).

- **Primary (`#01224B`)**: Primary buttons, sidebar header, important headings. Hover `#011A3A`, soft highlight `#E7EDF5`.
- **Accent (`#1F9CF8`)**: Links, active icons, progress indicators, focus rings. Soft selection `#E8F4FE`.
- **Neutrals**: Ink `#1F2937` for primary text, `#5B6672` for secondary labels and metadata, `#E4E7EB` for hairlines and dividers, `#F2F5F9` for table row hover, `#FFFFFF` for surfaces, `#F7F7F7` for page background.
- **Semantic**: Success `#157F3D`, Warning `#B45309`, Danger `#C02626` (never used decoratively).

```yaml
colors:
  primary: "#01224B"
  on-primary: "#FFFFFF"
  primary-hover: "#011A3A"
  primary-soft: "#E7EDF5"
  on-primary-soft: "#01224B"
  accent: "#1F9CF8"
  on-accent: "#01224B"
  accent-soft: "#E8F4FE"
  on-accent-soft: "#01224B"
  background: "#F7F7F7"
  on-background: "#1F2937"
  surface: "#FFFFFF"
  on-surface: "#1F2937"
  on-surface-secondary: "#5B6672"
  surface-hover: "#F2F5F9"
  outline: "#E4E7EB"
  success: "#157F3D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  danger: "#C02626"
  on-danger: "#FFFFFF"
  danger-soft: "#FEE2E2"
  on-danger-soft: "#991B1B"
```

## Typography

Two font families only: **IBM Plex Sans Arabic** for Arabic UI and **Inter** for English/Latin UI, product names, numbers, and codes. Scale is strictly bounded to `12, 14, 16, 20, 24, 32` px with weight `600` for headings and labels and `400` for body text.

```yaml
typography:
  display-sm:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
  headline-lg:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
  headline-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
  title-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-sm:
    fontFamily: "IBM Plex Sans Arabic"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  latin-display:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
  latin-body:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  latin-label:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
```

## Layout & Spacing

Desktop layouts use a fixed `264px` sidebar, `64px` top bar, `1440px` max content width, `24px` page padding, and a `12-column` grid. All spacing follows an `8px` scale (with `4px` micro-step). Splash and auth screens omit navigation chrome and center content with generous whitespace on `#F7F7F7`.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Flat hierarchy using **Low-contrast outlines** (`1px` `#E4E7EB` hairline borders) and tonal contrast between `#F7F7F7` page ground and `#FFFFFF` cards. Heavy drop shadows and backdrop blurs are forbidden.

## Shapes

Clean, restrained corners: `12px` for cards and dialogs, `8px` default for buttons and inputs, `4px` for small badges and progress tracks, and `9999px` for pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, brief, and functional. Welcome copy and status transitions fade in over `200ms` with `ease-out`; interactive state changes land in `150ms`. Splash loading completes under 2 seconds. Respect `prefers-reduced-motion` and animate only `opacity`, `transform`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  fade-in:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  progress-sweep:
    duration: 1500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 0.2, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, calm, and operational. No marketing fluff or exclamation-heavy copy.
- **Arabic default**: Natural, concise Modern Standard Arabic for ERP labels (e.g., `"نظام إدارة موارد الشركة"`, `"جارٍ التحضير..."`, `"أهلًا بك في نظام BME"`, `"إعادة المحاولة"`).
- **English parity**: Concise sentence-case English equivalents when toggled to LTR.
- **Error states**: State what failed clearly and provide a single direct recovery action (e.g., `"تعذر التحقق من الجلسة"` with `"إعادة المحاولة"`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Loading** → `@components/loading.html` — `loading-linear`, `loading-linear-2`, `loading-circular`, `loading-circular-2`, `loading-meter`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
