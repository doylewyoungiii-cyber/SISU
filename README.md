# SISU 0.5 — Mark Correction

## Finnish identity
This build uses a civic-patriotic Finnish identity: independence, resilience, responsibility, national sovereignty and public safety. The Finnish motto "Vapaa. Vahva. Valpas." means "Free. Strong. Vigilant." This is a fictional simulation, not an official Finnish government or intelligence service.

## Install
Upload the contents of this ZIP to the root of your existing SISU GitHub repository, preserving the `.github` and `data` folders. Replace existing `index.html`, `styles.css`, and `app.js`. Add the new files and folders:
- `.github/workflows/daily-cycle.yml`
- `.github/scripts/advance_campaign.py`
- `data/campaign-state.json`
- `manifest.webmanifest`
- `service-worker.js`
- `assets/sisu-mark.svg`

Then open GitHub repository Settings → Pages and ensure deployment from `main` / root is enabled.

## Enable the scheduled campaign cycle
The workflow `.github/workflows/daily-cycle.yml` runs daily at 05:15 UTC (07:15 EET during Finnish winter time; 08:15 EEST during summer time) and can also be run manually from the Actions tab. On each run it increments the simulated day, creates one routine fictional office update, and commits the state file. GitHub scheduled workflows may be delayed and are not guaranteed to run at an exact minute. The first scheduled run increments the seed state from day 1 to day 2.

After uploading, go to Actions. If GitHub asks, enable workflows. Open "SISU Daily Campaign Cycle" and use "Run workflow" once to test. Then open the site and click "Refresh campaign state."

## What this build does and does not do
- Server-side scheduled daily campaign progression via GitHub Actions.
- Published JSON campaign state that the dashboard can read.
- Installable PWA shell and basic offline caching.
- Dashboard can refresh state from the published file.

Not yet implemented:
- AI-authored independent staff decisions or nuanced narrative.
- Secure multi-device user accounts or database.
- Web Push notifications when the app is closed. Browser permission prompts alone do not provide background push. Reliable push requires subscription capture, a push service, VAPID keys and a server-side sender.
- A robust audit log and conflict-safe multi-user state.

## Fictional content and safety
All campaign events are invented routine simulation updates. This workflow does not scrape real intelligence or claim real-world events. The user-controlled character Doyle retains all consequential decisions. Never use the simulation as a source of real-world intelligence.


## Version 0.5 logo correction
The primary SISU mark is now a clean square Finnish-cross emblem. The shield-shaped clip path and conflicting pseudo-element dimensions have been removed. The PWA icon and service-worker cache version have also been updated. Replace the files in the repository root and preserve all hidden workflow folders.
