# SISU Operations Build 0.2

A responsive static dashboard prototype for the fictional Finnish Intelligence campaign.

## Upload to GitHub Pages
1. Extract the ZIP.
2. In the SISU GitHub repository, choose **Add file → Upload files**.
3. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root, replacing the existing files.
4. Commit the changes. GitHub Pages should redeploy automatically.

## What's new
- Finnish visual identity: Finnish flag, blue-and-white palette, lake/forest landscape, Finnish-language identity cues.
- Corrected office roster to eight personnel.
- Situation room with pending director attention, office activity, priorities and regional overview.
- Reporting inbox with locally saved review state.
- Case, personnel and source-register views.
- Responsive layout for phone screens.

## Important architecture note
This is the **front-end operations interface**, not the autonomous simulation service. It does not yet advance the campaign while the browser is closed, generate new reports on a schedule, or send phone push notifications. Those require a backend (database + scheduled simulation worker + push notification service) and secure subscription handling. Current report review state is stored in the browser's local storage only and is not synchronized across devices.

All personnel, source designations, cases and reports are fictional. Real-world country and geographic references are used as setting context only.
