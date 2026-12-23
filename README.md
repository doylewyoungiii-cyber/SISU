# SISU 0.8 — Playable Campaign

## What changed

### Map repair
- Removed the CARTO tile endpoint that displayed an API-key watermark.
- Both Operations and Cartographic styles now use standard OpenStreetMap tiles, with the Operations style applying a dark visual filter in the browser.
- No CARTO key is required. OSM tiles need an internet connection and attribution remains visible.
- City, case and regional-context layers are checked by default and can be toggled.

### Playable situations
The new Live Situations area contains three fictional, decision-driven scenarios:
- FI-002 contractor relationship (counterintelligence)
- FI-001-C corporate connection (strategic analysis)
- Regional rail-service disruption (regional security)

Each situation contains a briefing, known facts, a decision point and an outcome. Some decisions create follow-up stages. Characters can disagree with Doyle, and choices can have institutional consequences. The simulation does not decide for Doyle.

### Flexible session length
- Quick session (5–10 minutes): concise choice descriptions and short play.
- Full session (20–30 minutes): fuller context and longer decision descriptions.
- Pause and return later at any decision.

### Persistence
Situation progress and the decision log are stored in browser localStorage. They persist in the same browser on the same device. They do not yet sync between devices or users. Shared database synchronization is planned but not active.

## Install
Upload the contents of this ZIP to the root of your existing SISU repository, replacing matching files and preserving the `.github`, `data`, and `assets` folders. Hard refresh the site after deployment (Command + Shift + R).

## Important
All situations, reports, personnel and case material are fictional. The map is geographic context only. This is a simulation, not a real intelligence system or source of real-world operational instructions.
