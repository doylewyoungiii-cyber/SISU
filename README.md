# SISU 0.6 — Interactive Intelligence Reporting

## What changed
- Incoming reports now open into full report dossiers.
- Reports distinguish reported information, source/access, confidence, and analytical assessment.
- Doyle can select a response from several options.
- Each response creates a persistent local decision-log entry and, where applicable, a simulated office task or agenda item.
- The scheduled GitHub Action now creates a substantive fictional report each day, rotating through FI-17, FI-001-C, FI-002, regional resilience, FI-22 and European security.
- Daily report content includes decision options and simulated consequences.

## Install
Upload the contents of this ZIP to the root of the existing SISU repository. Replace `index.html`, `styles.css`, `app.js`, and `.github/scripts/advance_campaign.py`. Preserve `.github/workflows/daily-cycle.yml`, `data`, `assets`, `manifest.webmanifest`, and `service-worker.js`. If the workflow file is unchanged, it can remain in place.

After commit, open Actions and run "SISU Daily Campaign Cycle" manually once to generate a new substantive report. Then open SISU and refresh campaign state. Existing server reports remain in `data/campaign-state.json`.

## Persistence
Decision history and office task queue are currently saved in browser localStorage. They are local to that browser/device and are not yet synchronized to GitHub or a shared database. Scheduled reports are stored server-side in `data/campaign-state.json`.

## Simulation boundaries
All case content and events are fictional. A report is not automatically a finding. Source reliability and information credibility are separate. No real-world operational actions are performed. Doyle retains control of consequential decisions.
