# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One TFT player (the site owner) using it live during their own games. The iPad sits in landscape beside the PC as a second screen. Attention belongs to the game; the tracker gets glances and quick taps between actions.

## Product Purpose
A lobby scouter for TFT Set 19 (Prismatic Tour): tally how many of the 7 opponents are playing each trait or champion, so the player can spot open (uncontested) lanes and avoid contested ones. Success: an update takes one tap and the board reads in a glance.

## Positioning
A personal, single-purpose glance tool, not a stats site. It deliberately tracks lobby totals only, because tagging each opponent individually costs too much attention while playing.

## Operating Context
- Used mid-game on an iPad in landscape, touch only, beside the PC running TFT.
- Reference info (trait breakpoints, which champions carry a trait) is checked mid-game, so it must be one tap away from the scouting screen, not in a separate area.
- Counts reset between games.
- Hosted as static files on Cloudflare (tft.teerachot.com), deployed from the GitHub repo's main branch.

## Capabilities and Constraints
- Counts per trait and per champion, each capped at 7 (opponents). Tap adds 1; a deliberate gesture removes 1; undo and reset exist.
- Set data lives in `data.js` (traits with breakpoints/descriptions, champions with cost/traits), sourced from mobalytics.gg. Icons are self-hosted under `icons/`.
- Plain static HTML/CSS/JS, no build step. Counts persist in the browser's localStorage only.

## Brand Commitments
Should feel like Set 19's "Prismatic Tour" (music / concert theme). Not affiliated with Riot Games; don't present it as an official product.

## Evidence on Hand
Set 19 trait and champion data in `data.js`; trait SVG icons in `icons/24-*.svg`; champion portraits in `icons/champions/*.png`. No other assets.

## Product Principles
1. Glance first: the most important answer (what's open, what's contested) is readable from arm's length without scrolling.
2. One tap per action; nothing in the scouting loop needs typing or navigation.
3. Mistakes are cheap: removing and undoing are as easy as adding.
4. Reference is a peek, not a trip: details open over the board and close in one tap.
