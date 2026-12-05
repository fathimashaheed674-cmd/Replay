# Replay: Design System

## Vibe
Warm, tactile, vinyl-retro. Think record-shop sleeves, paper stock, 70s album art. Confident and handmade, never glossy.

## Hard rules (do NOT use)
- No neon colors, no purple or blue-violet gradients
- No gradients at all (flat color only)
- No glassmorphism, blur, frosted panels, or glow effects
- No soft diffuse drop shadows (use hard offset shadows instead)
- No generic "AI app" look: no sparkle icons, no centered gradient hero blob

## Colors
| Token | Hex | Use |
|---|---|---|
| paper | #F3E9D7 | page background |
| paper-dark | #E8DBC2 | cards, alternate sections |
| ink | #2B1E16 | main text, borders |
| vinyl | #1A1512 | dark panels, record discs, share card |
| tomato | #D9482B | primary accent, buttons, key numbers |
| mustard | #E3A72F | secondary accent, highlights |
| olive | #6B7A3A | chart color 3 |
| teal | #3F6B5E | chart color 4 |
| clay | #A8654A | chart color 5 |

Chart palette order: tomato, mustard, teal, olive, clay, ink.
Heatmap scale: paper-dark -> mustard -> tomato (stepped, not smooth gradient).
Check text contrast: ink on paper passes; use paper text on tomato/vinyl.

## Typography (all free on Google Fonts)
- **Headings:** Fraunces (soft retro serif), bold, tight line height
- **Body/UI:** DM Sans
- **Numbers and labels:** DM Mono, uppercase small labels with letter spacing
- Big stat numbers should be very large (3-5rem) in Fraunces

## Shape and surfaces
- Borders: 2px solid ink on cards and buttons
- Shadows: hard offset only, e.g. `4px 4px 0 #2B1E16`, no blur
- Radius: 12px on cards, 999px on pills, 50% on record discs
- Cards feel like record sleeves: paper-dark background, ink border, offset shadow
- Subtle paper grain overlay on the page background (tiny repeating noise image or SVG, 4-6% opacity)

## Signature motif: the record
- A vinyl disc (black circle, concentric grooves, tomato center label) is the logo mark, loading spinner (slow rotation), and decoration on the share card
- Draw it in SVG so it stays crisp

## Interactions
- Buttons: tomato fill, ink border, hard shadow; on hover shift up-left 2px and grow shadow; on press shadow collapses
- Transitions: 150-200ms, no bouncy animation
- Loading: spinning record plus a short friendly line ("Dropping the needle...")
- Errors: mustard banner with ink border, plain language

## Layout
- Mobile-first, single column on phones, max content width 1100px on desktop
- Generous spacing, section titles as small mono uppercase labels above big serif headings
- Every chart must be readable at 360px wide

## Share card
- 1080x1350 portrait, vinyl background, paper text, tomato and mustard accents
- Shows: total hours, top 3 artists, top track, and the Replay record logo