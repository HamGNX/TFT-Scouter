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
  count-idle: "#8a80a8"
typography:
  headline-lg:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline-md:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "tnum"
  headline-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "28px"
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
  title-md:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 800
  title-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  input:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
  body-md:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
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
  micro:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.35
  stamp:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    letterSpacing: "0.04em"
rounded:
  slot: "3px"
  tag: "5px"
  stamp: "6px"
  badge: "7px"
  chip: "9px"
  tile: "10px"
  control: "12px"
  laminate: "14px"
  pass: "16px"
  peek: "18px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  gutter: "14px"
components:
  pass:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.pass}"
    padding: "10px 12px 6px"
    height: "90px"
  pass-roomy:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.pass}"
    padding: "16px 12px 10px"
    height: "112px"
  comp-ticket:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.pass}"
    padding: "9px 10px 10px 0"
    height: "104px"
  tier-stub:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.foil-gold}"
    typography: "{typography.title-lg}"
    width: "40px"
  state-open:
    backgroundColor: "{colors.foil-mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "2px 8px"
  state-one:
    backgroundColor: "{colors.foil-gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "2px 8px"
  state-two:
    backgroundColor: "{colors.foil-pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.badge}"
    padding: "2px 8px"
  state-three:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.badge}"
    padding: "2px 8px"
  chip-open:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 6px 0 4px"
    height: "30px"
  chip-seen-once:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0 6px 0 4px"
    height: "30px"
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
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  stamp-sold-out:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.stamp}"
    rounded: "{rounded.stamp}"
    padding: "2px 4px"
  counter-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.control}"
    height: "52px"
---

# Design System: Prismatic Scouter

## Overview

**Creative North Star: "The All-Access Laminate"**

Every trait and champion is a backstage pass at the Prismatic Tour. A pass nobody holds stays blank: off-white laminate on lilac card stock. As opponents claim it, holographic foil creeps in, from a gold corner to a half wash to full foil with an ink border and a SOLD OUT stamp. A pass earns its foil from contest alone, so the board reads at arm's length: blank means open, shiny means crowded.

The system is dense and touch-first, built for an iPad in landscape beside a running game. Everything sits on one screen: a dark header lit like a stage, a board of 28 trait passes that never scrolls, and a light lilac Lobby panel hung from a foil lanyard ribbon. The panel uses the same laminate-and-foil language to answer the question behind the counting: which comps are still open, what is contested, seen once, and free. Type is one heavy grotesque with tabular numerals, so counts never jitter.

The world refuses the slate stats-dashboard grid with blue accents and numbered chips. It is fan-made and must not dress as an official Riot product.

**Key Characteristics:**
- Lilac card-stock ground, off-white laminate passes, deep aubergine ink.
- Five-colour holographic foil that shows how many opponents hold a pass, trait, champion or comp.
- Prismatic stage dressing on the dark surfaces only: coloured lights and rainbow edges on the header and the two sign cells.
- A punched lanyard slot on every pass, a torn stub on every comp ticket.
- One family, Bricolage Grotesque, heavy for names and counts, tabular numerals throughout.
- Motion that confirms a tap: a press compresses, foil sweeps, the Lobby reranks with FLIP.

## Colors

A quiet lilac-and-aubergine paper palette for the passes, framed by a prismatic stage: the paper stays out of the way until foil shows up on it to mark contest.

### Primary
- **Aubergine Ink** (ink): all primary type, icon masks, tier stubs, the level-3 border, the SOLD OUT stamp, counter and close buttons. The structural colour of the whole tool.
- **Backstage** (a gradient over ink): the header bar. Soft lights in pink, sky, violet and mint, closed by a 3px rainbow edge along the bottom. The two sign cells on the trait board (Origins, Classes) are lit the same way.
- **Ink Raised** (ink-2, at 80% with a 1px violet hairline): segmented control track, header pills and search field. **Ink Lifted** (ink-3): a pressed pill, and secondary type on foiled surfaces (breakpoints, info icon and `/7` on any held pass, peek tags).

### Secondary: Holographic Foil
- **Foil Pink**, **Foil Gold**, **Foil Mint**, **Foil Sky**, **Foil Violet**: never used flat as surface fills on their own. They combine into one conic foil gradient (from 200deg at 28% 18%: pink, gold, mint, sky, violet, back to pink), and into a straight rainbow for the 3px edges.
- **As signals:** **mint** means open (Open-lane underline, Open pill), **gold** means one opponent (Seen-once underline, `1 on Rock` pill) and **pink** means two or more (`2 on Rock` pill, the My comp warning). At three or more the pill turns ink. **Violet** outlines whatever is in My comp.
- **As tiers:** on an ink stub the letter is gold for S, mint for A, sky for B and stage haze for C.
- **As focus:** the ring is ink on light surfaces, and sky on the dark ones: header, sign cells and toast.

### Tertiary: Champion Cost
- **Cost Grey, Green, Blue, Purple, Amber** (cost-1 to cost-5): the 3px frame around a champion portrait, matching TFT's in-game cost colours so a portrait reads at a glance. A 7-cost champion takes the foil gradient as its frame.

### Neutral
- **Lilac Card Stock** (ground): page ground and the colour of every punched lanyard slot, so the slot reads as a hole through the pass.
- **Laminate White** (card): pass, comp ticket, chip, and Lobby row surfaces.
- **Laminate Edge** (card-line): 1.5px border on every laminate surface and the panel's dividing edge.
- **Lanyard Lilac** (lanyard-lilac): base of the Lobby panel under its pastel holo wash.
- **Muted Plum** (muted): breakpoints, the `/7` on an unclaimed pass, group notes, Lobby section labels, empty states. **Idle Plum** (count-idle) is for one thing: a count of 0.
- **Stage Light** (on-ink) and **Stage Haze** (on-ink-muted): text and controls on the header and sign cells.

### Named Rules
**The Foil Is Earned Rule.** On laminate, foil appears only where opponents hold something, and its amount is set by the count: 1 holder shows a gold-to-pink corner, 2 holders a half wash, 3 or more full foil with an ink border and a SOLD OUT stamp. A comp ticket is foiled by its most-held part. Never foil a pass, ticket, row or chip that has no count behind it.

**The Stage Is Prismatic Rule.** Off the laminate, foil belongs to the stage and marks a short, fixed list: the wordmark (chip and the word Prismatic), the active segment, the rim of New game, the header and sign-cell edges, the lanyard ribbon, a pinned pass's slot, a 7-cost frame, and count badges on portraits. Do not add to it.

**The Underline Speaks Rule.** A chip's 3px inset underline is its status: gold for held, mint for open. The chip surface stays laminate white.

## Typography

**Display Font:** Bricolage Grotesque (self-hosted variable woff2, weights 400 to 800, with system-ui fallback)
**Body Font:** Bricolage Grotesque

**Character:** One chunky, slightly quirky grotesque carries everything, from the 34px counts down to the 10px stamp. Weight does the hierarchy work; 800 for anything you read at a glance, 500 to 700 for supporting text.

### Hierarchy
- **Headline** (800, 32px, 0.9, -0.03em): the count on a trait pass; 34px on Unique passes, 30px in the peek, 28px on champion passes. The `/7` beside it drops to 14px/700 (12px on champions).
- **Title Large** (800, 24px, 1.05): the name in the peek, and the tier letter on a comp ticket.
- **Title** (800, 22px): board group headings (Origins, Classes, 3-cost) with a muted note beside them, or under them on a sign cell.
- **Title Medium** (800, 20px): the wordmark, contested counts, and tier letters in the panel.
- **Title Small** (800, 17px, 1.1): pass and comp names. Trait names never wrap: on iPads under 11 inches they shrink with the pass. Champion and Unique names wrap. Lobby rows use 15px, the two-up Contested rows 13px.
- **Input** (600, 16px): the search field. Any smaller and iOS zooms the page on focus.
- **Body** (500, 15px, 1.4): base text; descriptions and breakpoint text in the peek at 14px.
- **Body Small** (600, 13px, 1.25): breakpoint lines on passes (`3 · 5 · 7`), traits on champion passes, items in the comp peek. Chip names sit just under it at 12.5px/700.
- **Label** (800, 12px, 0.08em, uppercase): Lobby and peek section headings, each followed by its count in ink and a dotted rule to the panel edge. State pills use the size without the capitals; in rows they drop to 11px.
- **Stamp** (800, 10px, 0.04em): SOLD OUT, and nothing else.

### Named Rules
**The Tabular Rule.** `font-variant-numeric: tabular-nums` is set on body and inherited everywhere. Counts change constantly; digits must not shift width.

## Layout

A full-viewport app shell with no page scroll: a 64px header row (plus the status bar when it runs from the Home Screen), then a stage split into a board and a fixed 360px Lobby panel on the right. Gutters are 14px and respect the safe areas.

**The trait board is one screen.** 28 trait passes and 2 sign cells fill a 5x6 grid with 8px gaps. Rows share the height that is left and never drop below 90px, so the whole board fits from 692px of viewport height (iPad Safari with its tab bar) up to 820px (Home Screen). Nothing scrolls under a tap. Add a trait and this arithmetic has to be done again.

The other boards scroll: champions, Unique and search results in an auto-fill grid (minimum 144px, 10px gaps), comps in tickets of at least 330px, two across beside the panel. The Lobby panel scrolls internally in a crowded lobby; Open lanes is last, so it is the first to go below the fold.

Spacing is tight and small-stepped: 4px between chips and Lobby rows, 8px between trait passes and tickets, 10px between other passes. Density is the point; the player glances, so more answers on screen beats more air.

Responsive behaviour:
- **Up to 1175px (iPads under 11 inches):** trait names scale with their pass and the SOLD OUT stamp breaks into two lines, so no name is cut and the info button stays clear.
- **Up to 1060px:** the wordmark's text goes and its chip stays, so the search field keeps room for a whole word.
- **Up to 980px (iPad portrait):** the panel narrows to 300px, Contested drops to one column and peek names to 20px; the trait board becomes 3x10 and still fits without scrolling; the pill labels go, search stays; the toast wraps to stay over the panel.
- **Up to 760px (phone):** the header wraps and the segments take their own row, the Lobby moves above the board at up to 42vh with its ribbon along the bottom edge, and the trait board scrolls in as many 140px columns as fit (two on a phone) with full-width signs.

## Elevation & Depth

Depth is physical laminate, not floating UI. Passes sit on the card stock with a hairline bottom edge and a short soft drop; full-foil passes lift slightly more to feel heavier. The punched slot is the only inset shadow. The header, sign cells and Lobby panel are lit but cast nothing.

### Shadow Vocabulary
- **Laminate rest** (`box-shadow: 0 1px 0 rgba(29,21,48,.06), 0 6px 14px -10px rgba(29,21,48,.35)`): every pass at rest.
- **Sold-out lift** (`box-shadow: 0 10px 22px -12px rgba(29,21,48,.6)`): level-3 passes, comp tickets and Lobby rows, alongside the ink border.
- **Punched slot** (`box-shadow: inset 0 1px 2px rgba(29,21,48,.25)`): the lanyard slot (0.35 on the larger peek slot).
- **Toast** (`box-shadow: 0 12px 30px -10px rgba(29,21,48,.6)`): the undo toast, the only floating element.
- **Spotlight** (`box-shadow: 0 4px 14px -4px rgba(255,122,217,.6)`): under the active segment, the one coloured shadow.

### Named Rules
**The Laminate, Not Glass Rule.** Depth comes from card stock, laminate, and punched holes. No blur, no glassmorphism; the Lobby's pastel holo wash is a flat gradient on paper.

## Shapes

Rounded rectangles throughout, softened by size: 18px for the peek pass, 16px for passes and comp tickets, 14px for the My comp and trait blocks inside the panel, 12px for Lobby rows and buttons, 9px for chips, 7px for state pills and breakpoint badges, 6px for the stamp, full pills for header controls and the toast. A portrait's image takes its frame's radius minus the frame's thickness, so the coloured edge stays even. Laminate surfaces carry a 1.5px edge. Dashed and dotted lines mark tear-off structure: a 2px dashed divider separates a ticket's tier stub or a Lobby row's count and splits the peek's counter strip; dotted rules trail section labels.

**The Lanyard Slot Rule.** Every pass carries a punched slot centred at its top edge (30x6px, 3px radius, ground colour with an inset shadow; 40x7px on the peek pass). A pass without a slot is not a pass. A pinned pass swaps it for a wider foil slot (44px). Comp tickets, rows and chips are not passes and carry none.

## Components

### Pass (signature)
The trait or champion card: laminate that foils up as it gets claimed.
- **Shape:** 16px radius, 1.5px laminate edge, lanyard slot at top. At least 90px tall on the trait board, 112px elsewhere.
- **Content:** trait icon (28px ink mask) or champion portrait (48px, cost-coloured 3px frame), name, breakpoint line or traits, and a big count with its `/7`. An unclaimed count is a lighter plum.
- **Foil levels:** driven by `data-level` (0 to 3). Level 1: a gold-to-pink radial corner at bottom right. Level 2: the conic foil masked into a diagonal half wash. Level 3: full foil with a fine diagonal hologram grain, ink border, sold-out lift, and a SOLD OUT stamp. The same levels apply to comp tickets, Lobby rows, peek passes, and trait blocks; the last two skip the grain because long text sits on them.
- **Interaction:** a full-cover `button.hit` takes the tap (add one) and the hold (remove one after 450ms, shown by a 4px ink bar filling along the bottom edge). A finger that drifts more than 14px, or a board that scrolls, cancels both. A separate 44px peek button with an info icon sits in the top-right corner, above the hit layer. Keyboard: Enter or Space adds, Backspace, Delete, or minus removes.
- **Pinned:** anything in My comp gets a 3px violet outline and a foil slot.
- **Motion:** pressing compresses the pass to 0.96 scale (180ms). Gaining a holder sends a white sheen across the foil (500ms, ease-out `cubic-bezier(.16,1,.3,1)`). Foil opacity cross-fades over 400ms.

### SOLD OUT Stamp
- **Style:** ink fill, stage-light text, 2px light border with an outer ink ring, rotated -6deg. It sits between the icon and the info button on trait passes (on two lines up to 1175px), and under the info button on champion passes, never on top of either.
- **Motion:** stamps in from 1.8x scale and -14deg to rest over 320ms, only when a pass reaches 3 holders. Passes only: rows and tickets say it with full foil and an ink state pill.

### Comp Ticket
A meta comp as a landscape ticket, ranked best and most open first. Comps that need an augment form their own group below, and the panel never suggests them.
- **Shape:** 16px radius, at least 104px tall, a 40px ink stub on the left behind a dashed tear line with the tier letter.
- **Content:** name, state pill, play style and main trait (the one its guide plays around, or the core units' biggest when it names none), then the whole team as portraits up to 34px, cover star first, then the other core units, with stars on 3-star targets and a foil badge on any champion an opponent holds.
- **State pill:** `Open` in mint, `1 on Rock` in gold, `2 on K/DA` in pink, ink from 3. It always names the most-held part, because that is the part that will run out.
- **Interaction:** a tap opens the comp peek.

### Lobby Panel
The side panel is the lanyard, and everything on it is laminate.
- **Surface:** lanyard lilac with four soft radial washes (pink top right, sky mid left, mint bottom right, gold bottom left), a 1.5px laminate edge, and a 5px foil ribbon running down its left edge.
- **Order:** Best open comps, or My comp once the player has one; then Contested (2 or more holders), Seen once and Open lanes. Whatever is in My comp leaves the other lists. Each section has an uppercase label, most with a count.
- **Best open comps:** the three best-ranked comps as 44px rows: cover-star portrait, name, a small state pill, and an ink tier stub behind a dashed tear line.
- **My comp:** one laminate with a violet edge. The comp's tier, name and style open its peek; below, every part it needs and the rest of its team as 40px portraits with foil count badges, seven across in the 360px panel, so any comp stays within two rows there. The label carries the comp ticket's state pill, unless a pin added by hand is more contested: then it names that pin. Units that only fill the board don't count.
- **Contested:** two columns of 42px ticket stubs, most held first. Icon or portrait, name, and a 20px count behind a dashed tear line; foiled by level like a pass.
- **Motion:** rows rerank with FLIP in both directions. Moved rows slide from their old position (380ms), new rows rise 8px and fade in (300ms).
- **Empty states:** muted text in a 1.5px dashed box.

### Chips
- **Style:** laminate white, 1.5px edge, 9px radius, 30px tall, 12.5px/700 ink text with a 15px icon or 24px portrait.
- **State:** a 3px inset bottom underline carries status, mint for open, gold for held. Pressing scales to 0.96. Tapping opens the peek.

### Peek
The pass turned over, shown in place of the Lobby, never as a modal. It opens at its top.
- **Head:** a laminate peek pass (18px radius, larger slot), 44px icon or 56px portrait, 24px name with a kind tag, a 44px ink close button, and an Add to my comp button that fills with ink when pinned.
- **Counter strip:** a dashed tear line, then 56px ink minus and plus buttons (52px tall) around a 30px count.
- **Body:** description, breakpoints as 26px ink badges with text, a champion roster of 50px portraits, then three comps that use it, the ones built on it before the ones that only field it. A held champion shows a foil count badge.
- **Comp peek:** the head names the augment if the comp needs one, and swaps the counter for a verdict: the state pill beside Play this comp. The body lists core units and items (46px portrait, name, items in words, and a CORE tag on the units the guide itself names, tanks included), the rest of the board, its traits as chips, and a link to the full guide.

### Header Controls
- **Shape:** full pills, 44px touch height (40px inside the segmented control).
- **Segmented control:** ink-raised track; the active segment turns to foil with ink text and a pink spotlight below it.
- **Pills:** ink-raised with light text (Undo); the light variant (New game) is stage light with a 2px foil rim. Pressing deepens to ink-lifted; disabled drops to 40% opacity.
- **Search:** ink-raised pill field; focus draws a 2px sky ring. Spaces and punctuation don't matter (kda, k da and K/DA are one search). Results replace the board in one run: names that start with the query, then other matches, then comps, so the answer shows above the iPad keyboard. Return drops the keyboard. A 44px clear button shows while there is text, because Safari on iPad draws none.

### Home Screen Icon
A foil laminate with an ink star, tilted on a backstage ground (`icons/app-180.png`). From the Home Screen the app runs full screen and the header grows under the status bar.

### Toast
An ink pill at the bottom right, over the panel, so it never covers a pass; on a phone it is centred. New game and Play this comp add a light Undo button, which goes with the next change so it can't undo the wrong thing. Rises 24px and fades in over 350ms.

### Accessibility Plumbing
- Each pass's `button.hit` carries the live label (`Name, n of 7. Tap to add, hold to remove.`); the peek button is a separate, labelled control.
- An sr-only `#live` polite region announces every count change.
- Focus is a 3px ink outline at 2px offset (inset on passes), sky on dark surfaces. The panel re-renders on every change and puts focus back on the same control. A peek opened from the keyboard takes the focus to its close button, and closing it returns the focus to the pass or ticket it belongs to, if that is on screen. A held key counts as one press.
- Portraits ignore touches and button text can't be selected: holding is a gesture here, and must not open the iPad's image or copy menu.
- `prefers-reduced-motion` removes all transitions, the sweep, the stamp-in, and the FLIP.

## Do's and Don'ts

### Do:
- **Do** drive foil from the holder count only: gold-to-pink corner at 1, half wash at 2, full foil with ink border and SOLD OUT stamp at 3 or more.
- **Do** give every pass a punched lanyard slot in the ground colour.
- **Do** set everything in Bricolage Grotesque with tabular numerals; use 800 for names and counts.
- **Do** keep the Lobby in the order My comp or Best open comps, Contested, Seen once, Open lanes.
- **Do** keep the trait board on one screen, from 1180x692 up.
- **Do** mark chip status with the 3px underline: gold for held, mint for open.
- **Do** give every tappable pass a full-cover hit button with a separate peek button beside it, and announce changes through the live region.
- **Do** keep motion confirmatory: 0.96 press, 500ms ease-out foil sweep, FLIP rerank, all removed under reduced motion.

### Don't:
- **Don't** put foil on a pass, ticket, row or chip with no holders behind it, and don't extend the stage's list of foil marks.
- **Don't** fall back to a slate stats-dashboard grid with blue accents and numbered chips.
- **Don't** use blur or glass; depth is laminate and card stock.
- **Don't** present the tool as an official Riot Games product.
