---
name: London
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1b1b1d'
  surface-container: '#1f1f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e4e2e4'
  on-surface-variant: '#c5c6ce'
  inverse-surface: '#e4e2e4'
  inverse-on-surface: '#303032'
  outline: '#8f9098'
  outline-variant: '#45474d'
  surface-tint: '#bac6e6'
  primary: '#bac6e6'
  on-primary: '#24304a'
  primary-container: '#1b2740'
  on-primary-container: '#828eac'
  inverse-primary: '#525e7a'
  secondary: '#ccc6b8'
  on-secondary: '#333026'
  secondary-container: '#4a473c'
  on-secondary-container: '#bbb5a7'
  tertiary: '#e8c086'
  on-tertiary: '#432c00'
  tertiary-container: '#372300'
  on-tertiary-container: '#ab8853'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#bac6e6'
  on-primary-fixed: '#0f1b34'
  on-primary-fixed-variant: '#3b4761'
  secondary-fixed: '#e9e2d3'
  secondary-fixed-dim: '#ccc6b8'
  on-secondary-fixed: '#1e1b13'
  on-secondary-fixed-variant: '#4a473c'
  tertiary-fixed: '#ffdeae'
  tertiary-fixed-dim: '#e8c086'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#5d4213'
  background: '#131315'
  on-background: '#e4e2e4'
  surface-variant: '#353437'
  primary-dark: '#111A2C'
  primary-light: '#243353'
  parchment-deep: '#E8DCC4'
  surface-card: '#1F2D4A'
  brass-light: '#D4AF37'
  brass-dark: '#8A6D3B'
  postal-blue: '#2B3A67'
  ink-charcoal: '#1A1A1E'
  ink-muted: '#8E9AA8'
  alert-rust: '#A63A2E'
  success-sage: '#3D6952'
  status-amber: '#C97D32'
  groove-teal: '#3A7580'
typography:
  display-hero:
    fontFamily: Fraunces
    fontSize: 144px
    fontWeight: '600'
    lineHeight: 160px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Fraunces
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-md:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  accent-script:
    fontFamily: Caveat
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  headline-lg-mobile:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  gutter: 32px
  margin: 24px
---

## Brand & Style

The design system embodies the **Tactile Vintage Travel Study & Cartographic Command Center** archetype. It is a romanticized, academic, and deeply physical interface that rejects the sterile efficiency of modern SaaS in favor of the "deliberate craft" of a private library. The UI evokes the emotional response of opening a well-loved leather-bound atlas or receiving a hand-stamped postcard.

The aesthetic is a sophisticated blend of **Tactile Skeuomorphism and Brutalist Structure**. It utilizes physical metaphors—beveled brass, parchment grain, and floral debossing—to ground digital workflows in a sense of history and permanence. The brand personality is partner-like and scholarly, characterized by the "London" avatar, a presence that transforms the application from a utility into a curated study environment.

## Colors

The palette is anchored by **Primary Navy**, used for core backgrounds and structural surfaces, and **Surface Parchment**, reserved for content-heavy "analog" elements like notes and postcards. **Accent Brass** serves as the primary functional highlight, used for interactive states and focus indicators.

A high-contrast functional layer ensures accessibility: **Ink Charcoal** provides maximum legibility on parchment, while **Ink Muted** handles metadata. **Postal Blue** is reserved exclusively for decorative cursive annotations and stamp-like iconography. Status is communicated through a muted, vintage-inspired trio: **Success Sage**, **Status Amber**, and **Alert Rust**. 

To maintain the tactile narrative, all navy surfaces should feature a **4-8% opacity blind floral debossing pattern**, while parchment surfaces must include a subtle grain texture.

## Typography

The typography system is a four-tier hierarchy that balances historical character with technical precision:

- **Display (Fraunces)**: Used for high-impact page titles and "beveled plaque" headers. Always utilize optical sizing (144) for hero headers to emphasize the serif's dramatic weight.
- **Body (IBM Plex Sans)**: The workhorse for all interface data, tables, and settings. It provides a clean, neutral counterpoint to the expressive serifs.
- **Telemetry (JetBrains Mono)**: Reserved for timestamps, Git SHAs, and system runtimes to evoke a "cartographic data" feel.
- **Accent (Caveat)**: Used strictly for "London’s personal margin notes." Limit script usage to maximum one sentence; it should never appear on buttons, labels, or navigation.

## Layout & Spacing

This design system uses a **Fixed Grid** model on desktop (1280px max-width) and a **Fluid Grid** on mobile devices. The layout is driven by a 12-column system with 32px gutters, creating generous breathing room for the tactile textures to be visible.

**Breakpoints:**
- **Mobile (<768px)**: 4-column grid, 16px margins. Hero fonts scale down to `headline-lg-mobile`.
- **Tablet (768px - 1024px)**: 8-column grid, 24px margins.
- **Desktop (>1024px)**: 12-column fixed grid, 32px margins.

The spacing rhythm follows a geometric progression. Use `spacing.sm` for internal component padding and `spacing.lg` for standard card padding to maintain a dense, "command center" density while allowing for high-contrast separation.

## Elevation & Depth

Visual hierarchy is established through a **Directional Lighting Model** with a $135^\circ$ vector (light originating from the top-left). 

- **Tonal Layering**: Depth is created by stacking `primary-dark` (sunken/inset), `primary-navy` (surface), and `surface-card` (raised).
- **Physical Shadows**: Shadows are crisp and high-opacity to simulate physical objects. Resting cards use a deep shadow with a subtle white top-edge highlight (`1px inset`) to mimic a beveled edge.
- **Glows**: Interactive elements utilize "atmospheric glows" in Brass or Rust instead of simple color shifts.
- **Debossing**: Form fields and inset telemetry panels must use a dark inset shadow to appear "pressed" into the parchment or navy substrate.
- **3D Lift**: Interactive components must utilize a $+4\text{px}$ Y-axis translation and a $2^\circ$ tilt on hover to reinforce the tactile physicality.

## Shapes

The shape language is inspired by Parisian architecture and vintage postal ephemera. 

- **Arched Headers**: Large containers (Modals, Navbars) feature a `24px` top-border radius (`rounded-t-2xl`) to mimic the silhouette of arched windows and awnings.
- **Pills**: Interactive navigation toggles and the avatar dock use fully rounded shapes (`rounded-full`) to differentiate them from static content containers.
- **Plaques**: Badges and status indicators should be styled as beveled brass plaques with a `4px` radius.
- **Stamp Edges**: Postcard components should utilize a custom CSS mask to simulate perforated postage edges.

## Components

- **Buttons**: Primary buttons are styled as "Engraved Brass." They feature a linear gradient from `accent-brass` to `accent-brass-dark`, high-contrast `ink-charcoal` text, and a `1px` top-edge bevel. Hover states trigger the `brass-glow`.
- **Postcard Digest**: A specialized 3D card component. The front displays data in `Fraunces`, while the back (accessible via a 180-degree flip animation) contains handwritten notes in `Caveat` on a `surface-parchment` background.
- **Input Fields**: These must appear "Sunken" into the UI using a `2px` inset shadow. Text should be `JetBrains Mono` for a technical, typewriter-adjacent feel.
- **Chips & Badges**: Designed as wax seals or brass address plaques. Use `alert-rust` for "Overdue" seals and `accent-brass` for "Active" plaques.
- **The Atlas (Map)**: A central component utilizing custom parchment shaders and `postal-blue` ink lines for geographic data.
- **Cards**: All navy cards feature a `1px` border of `primary-light` and a subtle floral texture overlay. Cards should appear to "lift" towards the viewer on hover using physics-based transitions.