# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One TFT player (the site owner) using it live during their own games. The iPad sits in landscape beside the PC as a second screen. Attention belongs to the game; the tracker gets glances and quick taps between actions.

## Product Purpose
A lobby scouter for TFT Set 19 (Prismatic Tour): tally how many of the 7 opponents are playing each trait or champion, and turn that into an answer to "what should I play?": which meta comps are still open, and how contested the player's own comp is. Success: an update takes one tap and the answer reads in a glance.

## Positioning
A personal, single-purpose glance tool, not a stats site. It deliberately tracks lobby totals only, because tagging each opponent individually costs too much attention while playing.

## Operating Context
- Used mid-game on an iPad in landscape, touch only, beside the PC running TFT.
- Reference info (trait breakpoints, which champions carry a trait) is checked mid-game, so it must be one tap away from the scouting screen, not in a separate area.
- Counts and the pinned comp reset between games.
- Runs in Safari, or full screen from the iPad Home Screen, where the board gets the most room.
- Hosted as static files on Cloudflare (tft.teerachot.com), deployed from the GitHub repo's main branch.
- Browsers keep `data.js` and the images for 4 hours but always recheck `index.html`. The page therefore loads `data.js?v=<hash>`, so a new page never runs on old data. `node tools/check-data.js` fails and prints the new value when the hash is out of date.

## Capabilities and Constraints
- Counts per trait and per champion, each capped at 7 (opponents). Tap adds 1; a deliberate gesture removes 1; undo and reset exist.
- Meta comps with tier, play style, team and items. A comp is as contested as its most-held need: its core units, its 3-star units, the one-champion traits of both, any trait two of those 3-star units share, and its main trait: the one its guide plays around, or the core units' biggest when it names none. Core units are the cover star and every unit the guide's own text names, tanks included. Needs are never added up, because one opponent can hold several of them. One opponent costs a comp as much as one tier. Comps that need an augment name it, are listed apart and are never recommended.
- "Play this comp" pins the comp's needs and whole team as My comp; single traits and champions can be pinned too.
- One search field covers traits, champions and comps.
- Set data lives in `data.js` (traits with breakpoints/descriptions, champions with cost/traits, comps), sourced from mobalytics.gg. Icons are self-hosted under `icons/`.
- After a patch: follow the steps at the top of `tools/update-data.js`, read the diff, then run `node tools/check-data.js`.
- Plain static HTML/CSS/JS, no build step. Counts and pins persist in the browser's localStorage only.

## Brand Commitments
Should feel like Set 19's "Prismatic Tour" (music / concert theme). Not affiliated with Riot Games; don't present it as an official product.

## Evidence on Hand
Set 19 trait, champion and comp data in `data.js`; trait SVG icons in `icons/24-*.svg`; champion portraits in `icons/champions/*.png`; the Home Screen icon in `icons/app-180.png`. No other assets.

## Product Principles
1. Glance first: the most important answers (which comps are open, what's contested) are readable from arm's length without scrolling.
2. One tap per action; nothing in the scouting loop needs typing or navigation.
3. Mistakes are cheap: removing and undoing are as easy as adding.
4. Reference is a peek, not a trip: details open over the board and close in one tap.
