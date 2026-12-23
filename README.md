# SISU 0.7 — Regional Intelligence & Shared Persistence Foundation

## Map
The schematic panel has been replaced with an interactive Leaflet map centered on eastern Finland.
- High-detail OpenStreetMap base map, including mapped roads, railways, settlements and water features.
- Switchable dark operations and light cartographic basemaps.
- Toggleable city, regional-office and fictional case-context layers.
- Joensuu, Kuopio, Lappeenranta, Mikkeli, Kitee and Lieksa city markers.
- Fictional case markers are deliberately approximate regional context, not actual subject or facility locations.
- Map tiles require an internet connection. OpenStreetMap attribution is displayed.

## Install
Upload the contents of this ZIP to the root of the existing SISU repository. Replace `index.html`, `styles.css`, `app.js`, and `service-worker.js`. Add `backend-config.js` and `supabase-schema.sql`. Preserve the existing `.github`, `data`, and `assets` folders, including the scheduled workflow and daily report script.

## Shared database foundation
This build includes a Supabase configuration placeholder and starter SQL schema. It does not connect to a database until you create a Supabase project, run `supabase-schema.sql` in its SQL editor, and enter the project URL and anon/public key in `backend-config.js`. Never put a service_role key in browser code. The current decision/task records remain local browser storage until authenticated write policies and synchronization are configured.

## Limits
- GitHub Actions continues to advance the campaign and publish fictional daily reports.
- The map uses public OpenStreetMap data; it is geographic context, not a live operational intelligence feed.
- The Supabase adapter currently checks for a shared campaign-state connection; full two-way synchronization and authentication are a subsequent step.
- Browser notifications are not background push notifications.
- All case markers and reports are fictional. No real-world operational actions are performed.
