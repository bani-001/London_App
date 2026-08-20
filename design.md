# Design System & Visual Specification: London

**Document Version:** 1.0.0  
**Target Environment:** Desktop-First Web Application (Tailwind CSS, shadcn/ui, Three.js / R3F, Framer Motion, Rive Rig)  
**Primary Visual Archetype:** Tactile Vintage Travel Study & Cartographic Command Center  
**Role:** Single Source of Visual Truth for Tailwind/shadcn configuration, Google Stitch UI generation, 3D WebGL scenes, and Rive character state machines.

---

## 1. Product Snapshot

**London** is an opinionated personal command center designed for a solo developer-student juggling rigorous university coursework, daily competitive programming (LeetCode), open-source maintenance (GitHub), internship applications, health habits, and deep focus study blocks. 

Rather than adopting the sterile, icy neo-glassmorphism or generic corporate SaaS aesthetics of typical productivity software, London embraces a **tactile, vintage travel-study aesthetic** reminiscent of an 18th/19th-century cartographer's private library, analog vinyl listening rooms, Parisian facades, and wax-sealed postal correspondence. This deliberate physical warmth and textural richness transforms intense academic and technical labor into a deliberate, romantic craft, grounded by an expressive AI companion ("London") who lives inside the command center as a musical, quick-witted partner.

---

## 2. Visual Language — Moodboard Synthesis & Architectural Mapping

The visual system is derived directly from the curated 9-tile visual reference library. Every structural surface, texture, and component motif maps directly to a physical artifact:

```
+--------------------------------------------------------------------------------------------------+
|                                    MOODBOARD DERIVATION MATRIX                                   |
|                                                                                                  |
|   [1. Teal Vinyl Turntable]  -----> The Deep Work Deck, 3D Record Skins, Arc Radial Progress    |
|   [2. Embossed Navy Flora]   -----> App-wide Card Surface Textures (4-8% Subtle Normal/Overlay)  |
|   [3. Parisian Stone Facade] -----> Hero Framing, Arched Modal Headers, Address-Plaque Badges    |
|   [4. Navy Dome Awnings]     -----> Nav Bar Contour Silhouettes, Gilded Serif Section Headers    |
|   [5. Denim/Tan World Map]   -----> The Atlas Navigable Parchment Canvas                         |
|   [6. Postal Ephemera & Ink] -----> Notification Badges, Priority Reason Tooltips, Wax Seals     |
|   [7. Plaid Tartan & Script] -----> Empty States, Quiet-Hours Backgrounds, Onboarding Splash     |
|   [8. London Postcard Stack] -----> The Postcard Digest System (Typewriter + Vintage Stamps)     |
|   [9. Studio Mic Character]  -----> London's Rive Avatar (Bedroom-pop Artist, Headphones, Mic)   |
+--------------------------------------------------------------------------------------------------+
```

### 2.1 The Nine Reference Archetypes

1. **Tile 1: Vinyl Record with Teal-Blue Grooves & Cream Turntable Body**
   - *Source Visual:* Deep grooved vinyl record with iridescent teal/cerulean hue transitions, cream turntable chassis, polished chrome tonearm, and numeral-ring center label.
   - *Design Implementation:* Establishes the default 3D material family for **The Deep Work Deck**. Feeds all circular progress meters, time-elapsed orbital rings, spinning loading spinners, and audio-reactive radial waveforms.
2. **Tile 2: Embossed Navy Floral & Magnolia Filigree Texture**
   - *Source Visual:* Deep matte navy surface with blind debossed botanical and magnolia petal contours.
   - *Design Implementation:* Global subtle texture layer applied across app-wide cards, modals, and drawers. **Strict Rule:** Opacity is clamped between 4% and 8% overlay over dark navy backgrounds (`#1B2740`) so it provides tactile depth without competing with typography or contrast.
3. **Tile 3: Parisian Facade, Wrought-Iron Balconies & Gilded Address Plaques**
   - *Source Visual:* Warm Parisian limestone facade, deep navy double-timber doors, dark wrought-iron scrollwork, and gold-leaf stamped navy enamel address numbers.
   - *Design Implementation:* Structural framing for the Landing and Auth hero view. Modals utilize subtle arched top radii (`rounded-t-2xl`). The beveled navy-and-gold address plaque is abstracted into the official badge shape for streaks, version identifiers, and category tags.
4. **Tile 4: Navy Dome Awnings on Cream Stone & Gilded Serif Lettering**
   - *Source Visual:* Domed navy canvas storefront awnings over sand-cream masonry, paired with engraved gold Roman capitals.
   - *Strict Guardrail:* Mood and architectural shape reference ONLY. Never reproduce any real commercial brand logo or wordmark.
   - *Design Implementation:* Feeds the curved contour language of floating top bars and bottom docks. Section headers utilize high-contrast gold serif typography.
5. **Tile 5: World Map Silhouette on Tan-and-Navy Denim Texture**
   - *Source Visual:* High-contrast continental silhouettes printed in warm ochre/tan parchment across a cross-hatched navy-denim canvas.
   - *Design Implementation:* Serves as the base procedural canvas and shader terrain for **The Atlas (Spatial Task Canvas)**.
6. **Tile 6: Postal Ephemera, Wax Seals & Cursive Postal Blue Ink**
   - *Source Visual:* Aged cream linen envelope with French postal hand-stamps, circular cancellation date marks, engraved "Loi de 1816" circular seals, and flowing cursive signatures.
   - *Design Implementation:* Notification badge shapes, achievement unlock stamps, Priority Engine reasoning-tooltip chrome, and daily digest header seals.
7. **Tile 7: Dark Plaid/Tartan with Cream Pinstripe & Cursive Accent**
   - *Source Visual:* Heavy woven navy-and-brown wool tartan crossed with fine cream pinstripes and golden script lettering (*"Carpe Diem"*).
   - *Design Implementation:* Used for rich zero-data Empty State backplates, the background plate for Settings Quiet Hours, and the welcome splash frame during first-run onboarding.
8. **Tile 8: Vintage London Postcard Collage System**
   - *Source Visual:* Vintage multi-layered postcard collage with distressed postal stamps, typewriter typography, lion crest motifs, and monochromatic architecture frames.
   - *Strict Guardrail:* Collage and typography *style* only. Never reproduce real historical photographs or trademarked iconography literally.
   - *Design Implementation:* Direct design blueprint for **The Postcard Digest** front-face cover and canvas PNG export.
9. **Tile 9: Character Illustration (London Avatar Identity)**
   - *Source Visual:* Evocative painted illustration of a young woman with long dark wavy hair, expressive blue eyes, black over-ear studio headphones, black high-neck sleeveless dress, and elbow-length distressed fingerless gloves, leaning into a studio condenser microphone under warm ambient amber string lights.
   - *Design Implementation:* Definitive reference model for the **London AI Companion Avatar Widget**. Her studio aesthetic and headphones directly establish music and focus as core product rituals, seamlessly justifying the integrated Spotify feature.

---

### 2.2 Color Tokens & Semantic Palette

All interface elements strictly utilize this curated palette to ensure cohesive visual warmth and WCAG AA compliance (minimum 4.5:1 text contrast).

| Token Name | Hex Code | Semantic Role & UI Application |
| :--- | :--- | :--- |
| `primary-navy` | `#1B2740` | Deep indigo navy. Core background for dark modes, cards, navbar, and hero backdrops. |
| `surface-parchment` | `#F3ECDD` | Warm antique linen/parchment. Core background for light cards, postcard backs, notes editor. |
| `parchment-deep` | `#E8DCC4` | Assumption: Darkened parchment for borders, inset panels, and table row stripes. |
| `accent-brass` | `#B08D57` | Burnished antique brass/gold. Badges, active tab pills, focus timer needle, glow highlights. |
| `accent-brass-light` | `#D4AF37` | Assumption: Illuminated brass for hover states, active audio waveforms, and pin glows. |
| `postal-blue` | `#2B3A67` | Historical postal ink blue. Cursive annotations, stamp outlines, link highlights. |
| `alert-rust` | `#A63A2E` | Deep Venetian rust red. Overdue deadlines, high-priority glowing pins, destructive modals. |
| `success-sage` | `#3D6952` | Assumption: Muted vintage botanical green for completed tasks, streaks, passing grades. |
| `groove-teal` | `#3A7580` | Assumption: Cerulean teal for default vinyl record grooves and audio timeline bars. |
| `ink-charcoal` | `#1A1A1E` | Assumption: Deep charcoal fountain pen ink for crisp text on parchment surfaces. |

---

### 2.3 Typography Architecture

```
+--------------------------------------------------------------------------------------------------+
|                                    TYPOGRAPHIC HIERARCHY                                         |
|                                                                                                  |
|   1. Display / Serif   -----> Fraunces (Variable, Optical Size 144, SemiBold 600)                |
|                               *Use: Page Titles, Postcard Headlines, Plaque Numbers*             |
|                                                                                                  |
|   2. Body / Sans UI    -----> IBM Plex Sans (Regular 400, Medium 500, SemiBold 600)              |
|                               *Use: Task Data, Tables, Settings Controls, Code Metrics*          |
|                                                                                                  |
|   3. Monospace Code    -----> JetBrains Mono (Regular 400, Medium 500)                           |
|                               *Use: LeetCode Runtimes, Git SHAs, Timestamps, Keyboard Shortcuts* |
|                                                                                                  |
|   4. Humanist Script   -----> Caveat or Reenie Beanie (Medium 500, Optical Adjustment +15%)      |
|                               *Use: Postcard Back Letters, London Margin Notes ONLY (Max 1 Sent)*|
+--------------------------------------------------------------------------------------------------+
```

- **Display Serif:** *Fraunces* (Assumption: Playfair Display as fallback). Heavy, engraved-plaque weight with vintage warm serifs. Used for hero headlines, modal titles, and daily digest banners.
- **Body & Interface Sans:** *IBM Plex Sans* (Assumption: Inter as fallback). Clear, technical, humanist sans-serif offering maximum legibility for dense tables, forms, and command palette items.
- **Monospace Telemetry:** *JetBrains Mono*. Used for precise numeric stats, timecodes, Git commit hashes, and keyboard shortcut chips.
- **Humanist Script Accent:** *Caveat* (Assumption). Emulates authentic penmanship for London's personal handwritten debrief on the back of postcards. **Strict Rule:** Never use script fonts for dense body text, tables, or buttons.

---

## 3. Tactile 3D Depth & Physics Principles

London rejects flat, soulless interfaces in favor of physical, tangible weight:

1. **Directional Lighting Model:**
   - Consistent virtual light source angled from the top-left toward the lower-right ($135^\circ$ directional vector).
   - Card surfaces feature subtle top-edge 1px highlights (`rgba(255, 255, 255, 0.08)`) and bottom-right diffuse ambient occlusion shadows.
2. **Tactile Hover & Elevation Physics:**
   - Cards and interactive ephemera feature a subtle $2^\circ$ to $4^\circ$ 3D tilt and $+4\text{px}$ elevation lift on hover, mimicking the sensation of picking up a heavy postal card from a wooden desk.
   - Smooth spring physics powered by Framer Motion: `stiffness: 300, damping: 20`.
3. **Beveled & Debossed Border Treatments:**
   - Inset input fields and timers use debossed inner shadows (`inset 0 2px 4px rgba(0,0,0,0.3)`).
   - High-importance badges use beveled metallic edges mimicking stamped brass plaques.
4. **Physical Easing Curves:**
   - `ease-out` ($[0.16, 1, 0.3, 1]$) for elements dropping into place or modal entrances.
   - `ease-in-out` ($[0.65, 0, 0.35, 1]$) for double-sided 3D card flips (The Postcard Digest).

---

## 4. Master Screen Blueprint (Google Stitch Specification)

Stitch must generate comprehensive, high-fidelity mockups for each of the following screens, strictly adhering to the mapped moodboard motifs:

```
+--------------------------------------------------------------------------------------------------+
|                                    STITCH SCREEN BLUEPRINT                                       |
|                                                                                                  |
|   1. Auth & Landing            6. The Atlas (Parchment Map)    11. Command Palette Overlay       |
|   2. Onboarding (4 Steps)      7. Academic Tracker             12. Brain Dump Quick Capture      |
|   3. Command Center Dashboard  8. Coding Telemetry (GH/LC)     13. London Avatar (7 Expressions) |
|   4. Unified Task Ledger       9. Reminders Inbox              14. Spotify Hub & Deck Tie-in     |
|   5. The Deep Work Deck (3D)  10. Postcard Digest (3D Flip)    15. Settings & Source Manager     |
+--------------------------------------------------------------------------------------------------+
```

### Detailed Screen Directives:

1. **Landing / Login / Signup:**
   - *Motifs:* Parisian stone facade (Tile 3) + arched double-door hero card with brass door knocker motif and navy dome awning top bar (Tile 4).
   - *Layout:* Elegant centered authentication portal framed by deep navy paneling with subtle blind magnolia floral debossing (Tile 2).
2. **First-Run Onboarding (4 Step Carousel):**
   - *Motifs:* Tartan wool backplate (Tile 7) + warm amber study lighting + postal stamped progress steps (Tile 6).
   - *Steps:* 1. London Introduction → 2. Coding Source Connection → 3. Study/Quiet Hours Preferences → 4. Seed Data Population.
3. **Command Center Dashboard (Home):**
   - *Motifs:* Rich hybrid layout: Top navy awning nav bar, active orbital priority tasks list, live vinyl turntable mini-deck, and daily streak postal plaque.
4. **Unified Task Ledger (List View):**
   - *Motifs:* Structured ledger reminiscent of a vintage navigation logbook; priority badges rendered as engraved brass plates with hover reasoning tooltips.
5. **The Atlas (Spatial Map View):**
   - *Motifs:* Tan continental terrain over cross-hatched navy-denim canvas (Tile 5). Glowing task pins clustered into Archipelago, Forge, and Citadel regions, pulled toward the central "Today" beacon.
6. **The Deep Work Deck (3D Turntable Scene):**
   - *Motifs:* Photorealistic top-down/isometric turntable (Tile 1) with grooved teal vinyl, polished chrome tonearm tracking elapsed percentage, and Spotify/Course label ring.
7. **The Postcard Digest (Daily & Weekly Stack):**
   - *Motifs:* 3D double-sided vintage postcard (Tile 8). Front: retro postal cancellation stamps, London headline; Back: parchment texture with London's handwritten cursive debrief.
8. **Academic Tracker:**
   - *Motifs:* Leather-bound grade ledger with weighted trend line charts in antique gold and emerald sage over parchment paper.
9. **Coding Trackers (LeetCode & GitHub):**
   - *Motifs:* Dark navy instrumentation cards with brass flame counters for streaks, commit grid heatmaps rendered in amber/brass steps.
10. **Reminders Inbox (Paste & Classify):**
    - *Motifs:* Antique postal sorting desk desk drawer with raw text intake hopper and AI classification stamps.
11. **Health & Habit Tracker:**
    - *Motifs:* Minimalist dial gauges and water droplet stamps on dark wood grain.
12. **Global Command Palette (Cmd+K):**
    - *Motifs:* Floating brass-bordered obsidian modal with instant keyboard navigation hints and search indexing.
13. **Brain Dump Quick-Capture (Key 'N'):**
    - *Motifs:* Floating parchment scrap with quick-triage tags (Task, Note, Dismiss).
14. **Settings & Connected Sources Engine:**
    - *Motifs:* Brass slider controls (Personality Intensity 1–5), timezone selectors, and encrypted source management cards.

---

## 5. The London Avatar — Full Immersion & Expression Specification

London is a persistent companion embedded in the bottom-right viewport dock. Her visual aesthetic directly mirrors **Tile 9**: long wavy dark hair, pale skin, blue eyes, black studio headphones, black high-neck dress, and fingerless glove accents at a condenser mic.

```
+--------------------------------------------------------------------------------------------------+
|                                    AVATAR EXPRESSION MATRIX                                      |
|                                                                                                  |
|   +-------------------+  +-------------------+  +-------------------+  +---------------------+   |
|   |       IDLE        |  |     LISTENING     |  |     THINKING      |  |      SPEAKING       |   |
|   | Breathing loop,   |  | Head tilted,      |  | Eyes drift up/side|  | Audio-amplitude     |   |
|   | natural blinks,   |  | brows lifted,     |  | typing dots motif |  | mouth blend frames  |   |
|   | panel gaze drift  |  | audio waveform UI |  | (no generic spin) |  | (3-4 level visemes) |   |
|   +-------------------+  +-------------------+  +-------------------+  +---------------------+   |
|                                                                                                  |
|   +-------------------+  +-------------------+  +-------------------+                            |
|   |     DELIGHTED     |  |   SMUG / ROAST    |  |      NAGGING      |                            |
|   | Crinkled eyes,    |  | Smirk, one brow   |  | Hands on hips,    |                            |
|   | open smile, bounce|  | raised, arms cross|  | slow head-shake,  |                            |
|   | (genuine triumph) |  | (playful banter)  |  | one-line dismiss  |                            |
|   +-------------------+  +-------------------+  +-------------------+                            |
+--------------------------------------------------------------------------------------------------+
```

### 5.1 Avatar State Machine Specification

| State Name | Trigger Condition | Visual Motion & Expression Description | Notes & Guardrails |
| :--- | :--- | :--- | :--- |
| **1. Idle** | No active user interaction for $\ge 3\text{s}$. | Subtle continuous breathing loop ($y \pm 1.5\text{px}$), random blink cycle every $3\text{–}6\text{s}$, gentle head sway. Eyes subtly follow active cursor or open modal. | Default restful state. Renders smoothly with zero jitter. |
| **2. Listening** | User clicks mic / enters voice mode. | London tilts her head slightly toward the user, eyebrows raise with focused attentiveness. A glowing brass audio waveform pulses dynamically beside her mic. | Waveform matches browser `WebAudio` microphone input volume. |
| **3. Thinking** | Gemini API call in flight. | Eyes drift thoughtfully up and to the top-left; slight rhythmic head tilt; a vintage ink typing-dot ellipsis floats near her head. | Replaces all generic loading spinners. |
| **4. Speaking** | London TTS audio is playing back. | Mouth blends between 4 keyframe visemes (Closed, Slightly Open, Half Open, Wide) mapped directly to output audio amplitude. Eyes stay engaged. | Simple amplitude-driven blend is sufficient for v1; no complex phoneme rig required. |
| **5. Delighted** | User finishes a major task or maintains streak. | Bright open smile, eyes crinkle with genuine warmth, small excited vertical bounce ($+4\text{px}$). | Must read as sincere pride, not a corporate checkmark animation. |
| **6. Smug / Roasting** | Procrastination detected / playful banter. | Knowing smirk, one eyebrow cocked, posture shifts with arms loosely crossed. | Playful and teasing; strictly honors "never punch down" rule. |
| **7. Nagging** | High-priority overdue deadline warning. | Hands on hips, gentle sympathetic head-shake, direct gaze. | Always rendered with an immediate one-click "Dismiss / Snooze 3h" pill. |

### 5.2 Technical Architecture: 2D Rive Rig (Settled Decision)
- **Engine:** Built as a **2D Rive Vector State Machine Rig** (`@rive-app/react-canvas`), NOT a heavy 3D mesh model.
- **Rationale:** Preserves the nuanced hand-painted illustration style of Tile 9, provides butter-smooth real-time interpolation between states, and conserves WebGL GPU budget for the 3D Turntable and Atlas map.
- **Fallback:** Lottie JSON cross-fade animations if WebAssembly Rive fails to initialize.
- **Structural Formats for Stitch:**
  - *Collapsed Dock:* 64px circular brass-bordered floating bubble with idle avatar head.
  - *Expanded Chat Drawer:* 380px flyout card with avatar bust in header and conversational thread.
  - *Voice Overlay Panel:* Full-height modal with centered interactive avatar bust and audio waveform.

---

## 6. Spotify Integration & Audio Rituals

Grounded directly in London's identity as a headphone-wearing bedroom-pop creator (Tile 9) and the turntable study metaphor (Tile 1), Spotify is a native ritual.

```
+--------------------------------------------------------------------------------------------------+
|                                    SPOTIFY FEATURE ARCHITECTURE                                  |
|                                                                                                  |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
|   |   SPOTIFY CONNECT AUTH   |  |   NOW PLAYING MINI-DOCK  |  |    DEEP WORK TURNTABLE TIE   |   |
|   |                          |  |                          |  |                              |   |
|   |  - Official Spotify      |  |  - Persistent top-bar    |  |  - Live Album Art Center     |   |
|   |    Brand Button (Green)  |  |    mini-player card      |  |    Label on 3D Vinyl         |   |
|   |  - Full OAuth 2.0 PKCE   |  |  - Track / Artist info   |  |  - Fallback to course skin    |   |
|   |  - Connected / Err State |  |  - Brass progress scrub  |  |    instant on disconnect     |   |
|   +--------------------------+  +--------------------------+  +------------------------------+   |
+--------------------------------------------------------------------------------------------------+
```

### 6.1 Requirements & Screen Specifications
1. **OAuth Connection Modal:**
   - *Strict Brand Compliance:* Utilizes the official Spotify Green button (`#1DB954`) with white wordmark and circular soundwave logo per official Spotify Developer Brand Guidelines (no custom styling or moodboard alteration).
   - *States:* Disconnected ("Connect Spotify for Focus Playlists"), Authenticating, Connected (showing user profile and active device), and Token Expired error state with single-click refresh.
2. **Now Playing Mini-Dock:**
   - Docked discreetly in the top navigation or adjacent to London's avatar bubble.
   - Displays 40px album thumbnail with rounded corners (`rounded-md`), track title, artist name, play/pause/skip buttons, and an antique brass audio scrub bar (`#B08D57`).
3. **Deep Work Deck Dynamic Center Label:**
   - When active and playing a Spotify track, the 3D Vinyl Record's center label texture dynamically projects the **live album art thumbnail** onto the spinning turntable.
   - **Graceful Fallback:** If music pauses, disconnects, or fails, the label instantly cross-fades back to the procedural course color palette skin. **Never displays a broken image icon.**
4. **Focus Playlist Picker:**
   - Modal accessible from the Deep Work Deck allowing users to select from curated focus playlists (e.g., *Lofi Beats*, *Synthwave Coding*, *Dark Classical*) or paste a custom Spotify Playlist URI to automatically trigger playback when focus starts.

---

## 7. Concrete Design Tokens & Tailwind Configuration

This table provides exact values for the Tailwind CSS config (`tailwind.config.ts`) and Google Stitch theme variables:

```typescript
// Tailwind Configuration Token Export
export const londonTheme = {
  colors: {
    primary: {
      navy: '#1B2740',       // Deep indigo background
      dark: '#111A2C',       // Inset panel background
      light: '#243353',      // Hover card background
    },
    surface: {
      parchment: '#F3ECDD',  // Light surface/paper
      deep: '#E8DCC4',       // Border/inset parchment
      card: '#1F2D4A',       // Default dark card surface
    },
    accent: {
      brass: '#B08D57',      // Primary brass metal
      brassLight: '#D4AF37', // Gilded highlight
      brassDark: '#8A6D3B',  // Beveled shadow
    },
    ink: {
      postalBlue: '#2B3A67', // Cursive & postmark blue
      charcoal: '#1A1A1E',   // High-contrast dark ink
      muted: '#8E9AA8',      // Secondary metadata text
    },
    status: {
      rust: '#A63A2E',       // Alert / Urgent Red
      sage: '#3D6952',       // Success / Green
      amber: '#C97D32',      // In-Progress / Warning
      teal: '#3A7580',       // Turntable Groove Teal
    },
    spotify: {
      green: '#1DB954',      // Official brand green
    }
  },
  fontFamily: {
    serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
    sans: ['IBM Plex Sans', 'Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
    script: ['Caveat', 'Reenie Beanie', 'cursive'],
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
  },
  borderRadius: {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    '2xl': '24px',
    full: '9999px',
  },
  boxShadow: {
    'card-rest': '0 4px 12px rgba(10, 15, 26, 0.45), 0 1px 2px rgba(255, 255, 255, 0.05) inset',
    'card-hover': '0 12px 28px rgba(10, 15, 26, 0.65), 0 2px 4px rgba(176, 141, 87, 0.2)',
    'modal': '0 24px 48px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(176, 141, 87, 0.35)',
    'brass-glow': '0 0 16px rgba(212, 175, 55, 0.35)',
    'rust-glow': '0 0 16px rgba(166, 58, 46, 0.45)',
  }
};
```

---

## 8. Universal Constraints & Accessibility Directives

1. **The Four-State Visual Mandate (Non-Negotiable):**
   - Every single screen and component designed by Stitch must include mockups for:
     1. **Authenticated / Populated State**
     2. **Loading State** (Tactile shimmer skeletons mimicking engraved paper grooves)
     3. **Empty State** (Tartan or clean parchment backplate with warm London prompt)
     4. **Error State** (Antique rust alert banner with retry stamp button)
2. **Contrast & Legibility:**
   - All body text on navy surfaces must achieve a contrast ratio $\ge 4.5:1$ (using white `#FFFFFF` or light parchment `#F3ECDD`).
   - Text on light parchment cards must use dark charcoal `#1A1A1E` or postal blue `#2B3A67`.
3. **Motion Sensitivity & Reduced-Motion Graceful Degradation:**
   - If `prefers-reduced-motion: reduce` is enabled:
     - 3D turntable spinning and tonearm swing are disabled; replaced with a static 2D dial and progress bar.
     - The London avatar Rive rig ceases idle breathing and head-tracking, remaining on a static pleasant keyframe with instant 100ms cross-fades between expression states.
     - Postcard 3D flip animation collapses to an instant 150ms opacity cross-fade.
4. **Responsive Breakpoints & Touch Accommodations:**
   - *Desktop ($>1024\text{px}$):* Full dual-view mode (List + Atlas side-by-side or split), full WebGL turntable, persistent avatar floating dock.
   - *Mobile / Tablet ($\le 1024\text{px}$):*
     - The Atlas map transitions from free mouse-pitching to clean touch-pinch/pan canvas.
     - The Deep Work Deck switches to a vertical card layout with touch-friendly record drag-to-scrub.
     - London avatar docks into the bottom navigation bar as an interactive header icon.
