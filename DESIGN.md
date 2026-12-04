---
name: Prismatic Scouter
description: A fan-made TFT Set 19 lobby scouter where every trait is a backstage pass whose foil lights up as opponents claim it.
colors:
  ink: "#1d1530"
  ink-2: "#2e2447"
  ink-3: "#3d3160"
  muted: "#675d86"
  ground: "#efeaf8"
  card: "#fbf9ff"
  card-line: "#e0d8f0"
  lanyard-lilac: "#f4effd"
  on-ink: "#f6f2ff"
  on-ink-muted: "#b3a8d6"
  foil-pink: "#ff7ad9"
  foil-gold: "#ffd36e"
  foil-mint: "#7affc8"
  foil-sky: "#7ab8ff"
  foil-violet: "#c18bff"
  cost-1: "#8a8fa3"
  cost-2: "#2fa36b"
  cost-3: "#2f7fe0"
  cost-4: "#a14fe0"
  cost-5: "#e39b12"
typography:
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  title-lg:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
  body-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.25
    fontFeature: "tnum"
  label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    letterSpacing: "0.08em"
rounded:
  stamp: "7px"
  chip: "9px"
  control: "12px"
  pass: "16px"
  peek: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "10px"
  md: "12px"
  lg: "18px"
components:
  pass:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.pass}"
    padding: "16px 12px 10px"
    height: "112px"
  chip-open:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 8px 0 5px"
    height: "32px"
  chip-seen-once:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 8px 0 5px"
    height: "32px"
  pill:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  pill-light:
    backgroundColor: "{colors.on-ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  segment-active:
    backgroundColor: "{colors.on-ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "40px"
  stamp-sold-out:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.stamp}"
    padding: "3px 7px"
  counter-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: "52px"
---

# Design System: Prismatic Scouter

## Overview

**Creative North Star: "The All-Access Laminate"**

Every trait and champion is a backstage pass at the Prismatic Tour. A pass nobody holds stays blank: off-white laminate on lilac card stock. As opponents claim it, holographic foil creeps in, from a gold corner to a half wash to full foil with an ink border and a SOLD OUT stamp. Contest is the only thing that earns colour, so the board reads at arm's length: blank means open, shiny means crowded.

The system is dense and touch-first, built for an iPad in landscape beside a running game. Everything sits on one screen: an ink header bar, a grid of passes, and a light lilac Lobby panel hung from a foil lanyard ribbon, where the same laminate-and-foil language ranks what is contested, seen once, and still open. Type is one heavy grotesque with tabular numerals, so counts never jitter.

The world refuses the slate stats-dashboard grid with blue accents and numbered chips. It is fan-made and must not dress as an official Riot product.

**Key Characteristics:**
- Lilac card-stock ground, off-white laminate passes, deep aubergine ink.
- Five-colour holographic foil, used only to show how many opponents hold a pass.
- A punched lanyard slot on every pass.
- One family, Bricolage Grotesque, heavy for names and counts, tabular numerals throughout.
- Motion that confirms a tap: a press compresses, foil sweeps, the Lobby reranks with FLIP.

## Colors

A quiet lilac-and-aubergine paper palette that stays out of the way until the holographic foil shows up to mark contest.

### Primary
- **Aubergine Ink** (ink): header bar, all primary type, icon masks, the level-3 pass border, the SOLD OUT stamp, counter and close buttons. The structural colour of the whole tool.
- **Ink Raised** (ink-2) and **Ink Lifted** (ink-3): segmented control track, header pills and search field on the ink bar; ink-3 also carries secondary type on foiled surfaces (breakpoints on level 2 and 3 passes, peek tags).

### Secondary: Holographic Foil
- **Foil Pink**, **Foil Gold**, **Foil Mint**, **Foil Sky**, **Foil Violet**: never used flat as surface fills on their own. They combine into one conic foil gradient (from 200deg at 28% 18%: pink, gold, mint, sky, violet, back to pink). Two of them also carry single-meaning signals: **gold** underlines a Seen-once chip and **mint** underlines an Open-lane chip. The focus ring is ink on light surfaces and sky inside the ink header.

### Tertiary: Champion Cost
- **Cost Grey, Green, Blue, Purple, Amber** (cost-1 to cost-5): the 3px frame around a champion portrait, matching TFT's in-game cost colours so a portrait reads at a glance. A 7-cost champion takes the foil gradient as its frame.

### Neutral
- **Lilac Card Stock** (ground): page ground and the colour of every punched lanyard slot, so the slot reads as a hole through the pass.
- **Laminate White** (card): pass, chip, and Lobby row surfaces.
- **Laminate Edge** (card-line): 1.5px border on every laminate surface and the panel's dividing edge.
- **Lanyard Lilac** (lanyard-lilac): base of the Lobby panel under its pastel holo wash.
- **Muted Plum** (muted): breakpoints, `/7` denominators, group counts, Lobby section labels, empty states.
- **Stage Light** (on-ink) and **Stage Haze** (on-ink-muted): text and active controls on the ink header bar.

### Named Rules
**The Foil Is Earned Rule.** Foil appears only where opponents hold a pass, and its amount is set by the count: 1 holder shows a gold-to-pink corner, 2 holders a half wash, 3 or more full foil with an ink border and a SOLD OUT stamp. Never use foil as decoration on a surface with no count behind it. The only exceptions are brand marks of the world itself: the wordmark's foil chip and the Lobby's lanyard ribbon.

**The Underline Speaks Rule.** In the Lobby, a chip's 3px inset underline is its status: gold for Seen once, mint for Open lane. The chip surface stays laminate white.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted variable woff2, weights 400 to 800, with system-ui fallback)
**Body Font:** Bricolage Grotesque

**Character:** One chunky, slightly quirky grotesque carries everything, from the 34px counts down to the 12px labels. Weight does the hierarchy work; 800 for anything you read at a glance, 500 to 700 for supporting text.

### Hierarchy
- **Headline** (800, 34px, 0.9, -0.03em): the count on each pass; the `/7` beside it drops to 14px/700 in muted plum. The Lobby's contested counts use the same voice at 24px.
- **Title Large** (800, 24px, 1.05): the peek's trait or champion name.
- **Title** (800, 22px): board group headings (Origins, Classes) with a muted 14px count beside them.
- **Title Small** (800, 17px, 1.1): pass names, single line with ellipsis. Lobby row names use 15px/800.
- **Body** (500, 15px, 1.4): base text; trait descriptions in the peek at 14px/1.5.
- **Body Small** (600, 13px, 1.25): breakpoint lines on passes (`3 · 5 · 7`), chip names at 13px/700.
- **Label** (800, 12px, 0.08em, uppercase): Lobby and peek section headings (Contested, Seen once, Open lanes, Breakpoints, Champions), each followed by its count in ink and a dotted rule to the panel edge. Also the SOLD OUT stamp at 0.06em.

### Named Rules
**The Tabular Rule.** `font-variant-numeric: tabular-nums` is set on body and inherited everywhere. Counts change constantly; digits must not shift width.

## Layout

A full-viewport app shell with no page scroll: a 64px ink header row, then a stage split into a scrolling board and a fixed 340px Lobby panel on the right. The board is an auto-fill grid of passes (minimum 144px, 10px gaps), grouped under headings, with 18px gutters that respect safe-area insets. The Lobby panel scrolls internally but must fit its Contested, Seen once, and Open lanes sections at 1180x820 without scrolling.

Spacing is tight and small-stepped: 4px between chips and Lobby rows, 10px between passes, 12px panel padding, 18px board gutters. Density is the point; the player glances, so more answers on screen beats more air.

Responsive behaviour:
- **Up to 980px:** the panel narrows to 300px, search is hidden, segment padding tightens.
- **Up to 760px:** the header wraps, the Lobby moves above the board at up to 42vh, its lanyard ribbon turns horizontal along the panel's bottom edge, pass minimum drops to 140px, and header pills lose their text labels.

## Elevation & Depth

Depth is physical laminate, not floating UI. Passes sit on the card stock with a hairline bottom edge and a short soft drop; full-foil passes lift slightly more to feel heavier. The punched slot is the only inset shadow. The ink header, Lobby panel, and controls are flat.

### Shadow Vocabulary
- **Laminate rest** (`box-shadow: 0 1px 0 rgba(29,21,48,.06), 0 6px 14px -10px rgba(29,21,48,.35)`): every pass at rest.
- **Sold-out lift** (`box-shadow: 0 10px 22px -12px rgba(29,21,48,.6)`): level-3 passes and Lobby rows, alongside the ink border.
- **Punched slot** (`box-shadow: inset 0 1px 2px rgba(29,21,48,.25)`): the lanyard slot (0.35 on the larger peek slot).
- **Toast** (`box-shadow: 0 12px 30px -10px rgba(29,21,48,.6)`): the undo toast, the only floating element.

### Named Rules
**The Laminate, Not Glass Rule.** Depth comes from card stock, laminate, and punched holes. No blur, no glassmorphism; the Lobby's pastel holo wash is a flat gradient on paper.

## Shapes

Rounded rectangles throughout, softened by size: 16px for passes, 18px for the peek pass, 12px for Lobby rows and icon buttons, 9px for chips, 7px for the stamp and breakpoint badges, full pills for header controls and the toast. Laminate surfaces carry a 1.5px edge. Dashed and dotted lines mark tear-off structure: a 2px dashed divider separates a Lobby row's count like a ticket stub and splits the peek's counter strip; dotted rules trail section labels.

**The Lanyard Slot Rule.** Every pass carries a punched slot centred at its top edge (30x6px, 3px radius, ground colour with an inset shadow; 40x7px on the peek pass). A pass without a slot is not a pass.

## Components

### Pass (signature)
The trait or champion card: laminate that foils up as it gets claimed.
- **Shape:** 16px radius, 1.5px laminate edge, minimum 112px tall, lanyard slot at top.
- **Content:** trait icon (32px ink mask) or champion portrait (48px, cost-coloured 3px frame), name, breakpoint line, and a big count with a muted `/7`. An unclaimed count is a lighter plum.
- **Foil levels:** driven by `data-level` (0 to 3). Level 1: a gold-to-pink radial corner at bottom right. Level 2: the conic foil masked into a diagonal half wash. Level 3: full foil, ink border, sold-out lift, and a SOLD OUT stamp. The same levels apply to Lobby rows, peek passes, and trait blocks.
- **Interaction:** a full-cover `button.hit` takes the tap (add one) and the hold (remove one after 450ms, shown by a 4px ink bar filling along the bottom edge). A separate 40px peek button with an info icon sits in the top-right corner, above the hit layer. Keyboard: Enter or Space adds, Backspace, Delete, or minus removes.
- **Motion:** pressing compresses the pass to 0.96 scale (180ms). Gaining a holder sends a white sheen across the foil (500ms, ease-out `cubic-bezier(.16,1,.3,1)`). Foil opacity cross-fades over 400ms.

### SOLD OUT Stamp
- **Style:** ink fill, stage-light text, 2px light border with an outer ink ring, rotated -6deg, top-left of the pass.
- **Motion:** stamps in from 1.8x scale and -14deg to rest over 320ms, only when a pass reaches 3 holders. In Lobby rows it appears as a small inline ink tag after the name.

### Lobby Panel
The side panel is the lanyard, and everything on it is laminate.
- **Surface:** lanyard lilac with four soft radial washes (pink top right, sky mid left, mint bottom right, gold bottom left), a 1.5px laminate edge, and a 5px foil ribbon running down its left edge.
- **Order:** My comp first when the player has pinned passes (rows, with a pink "N contested" tag when 2+ opponents share them; pinned passes leave the other lists and get a violet outline and foil lanyard slot on the board), then Contested (2 or more holders) as ranked Lobby rows, then Seen once as gold-underlined chips, then Open lanes as mint-underlined chips. Each section has an uppercase label with its count.
- **Lobby row:** a laminate ticket stub. Icon or portrait, name, seven pips (14x5px, ink when held), and a 24px count behind a dashed tear line; foiled by level like a pass. Rows rerank with FLIP: moved rows slide from their old position (380ms), new rows rise 8px and fade in (300ms).
- **Empty states:** muted text in a 1.5px dashed box.

### Chips
- **Style:** laminate white, 1.5px edge, 9px radius, 32px tall, 13px/700 ink text with a 16px icon or 24px portrait.
- **State:** a 3px inset bottom underline carries status, mint for Open lane, gold for Seen once. Pressing scales to 0.96. Tapping opens the peek.

### Peek
The pass turned over, shown in place of the Lobby, never as a modal.
- **Head:** a laminate peek pass (18px radius, larger slot), 44px icon or 56px portrait, 24px name with a kind tag, and a 44px ink close button.
- **Counter strip:** a dashed tear line, then 56px ink minus and plus buttons (52px tall) around a 30px count.
- **Body:** description, breakpoints as 26px ink badges with text, and a champion roster of 50px portraits. A held champion shows a foil count badge.

### Header Controls
- **Shape:** full pills, 44px touch height (40px inside the segmented control).
- **Segmented control:** ink-raised track; the active segment flips to stage light with ink text (250ms).
- **Pills:** ink-raised with light text (Undo); the light variant (New game) inverts. Pressing deepens to ink-lifted; disabled drops to 40% opacity.
- **Search:** ink-raised pill field; focus draws a 2px sky ring.

### Toast
An ink pill centred at the bottom with an optional light Undo button; rises 24px and fades in over 350ms.

### Accessibility Plumbing
- Each pass's `button.hit` carries the live label (`Name, n of 7. Tap to add, hold to remove.`); the peek button is a separate, labelled control.
- An sr-only `#live` polite region announces every count change.
- Focus is a 3px sky outline at 2px offset (inset on passes).
- `prefers-reduced-motion` removes all transitions, the sweep, the stamp-in, and the FLIP.

## Do's and Don'ts

### Do:
- **Do** drive foil from the holder count only: gold-to-pink corner at 1, half wash at 2, full foil with ink border and SOLD OUT stamp at 3 or more.
- **Do** give every pass a punched lanyard slot in the ground colour.
- **Do** set everything in Bricolage Grotesque with tabular numerals; use 800 for names and counts.
- **Do** keep the Lobby in the order Contested, Seen once, Open lanes, and keep it readable at 1180x820 without scrolling.
- **Do** mark chip status with the 3px underline: gold for Seen once, mint for Open lane.
- **Do** give every tappable pass a full-cover hit button with a separate peek button beside it, and announce changes through the live region.
- **Do** keep motion confirmatory: 0.96 press, 500ms ease-out foil sweep, FLIP rerank, all removed under reduced motion.

### Don't:
- **Don't** put foil on a surface with no holders behind it; the wordmark chip and the lanyard ribbon are the only exceptions.
- **Don't** fall back to a slate stats-dashboard grid with blue accents and numbered chips.
- **Don't** use blur or glass; depth is laminate and card stock.
- **Don't** present the tool as an official Riot Games product.
