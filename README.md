# SISU — Autonomous Operations 0.3

This is the next static-site prototype for the Finnish campaign.

## Install
Upload `index.html`, `styles.css`, and `app.js` to the root of the SISU GitHub repository, replacing the existing files. Keep GitHub Pages configured to deploy `main` from `/ (root)`.

## What changed
- One real day advances one simulated campaign day.
- The local simulation clock catches up elapsed days when the dashboard is reopened.
- Each elapsed simulated day adds a routine fictional office update to the reporting inbox.
- Report review state and simulation progress are saved in this browser's localStorage.
- Browser notifications can be enabled, but only while the page is open and running.

## Important limitations
This is a local browser prototype, not yet a true always-on server simulation. It does not execute while every browser is closed, synchronize between devices, or send reliable background push notifications. Those capabilities require a hosted backend, database, scheduled worker, and push-notification service. Do not treat generated fictional content as real intelligence.

The daily event generator intentionally creates routine office updates rather than inventing real-world geopolitical events or making consequential decisions for Doyle.
