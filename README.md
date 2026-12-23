# SISU 1.0 — Campaign Memory

## What changed
- Team Chat now passes a structured campaign-memory snapshot to the configured AI endpoint.
- The snapshot includes active case briefs, source register, incoming reports, recent player decisions, situation progress and personnel roles.
- Each staff member receives their own persona/role instructions and their own conversation history.
- Individual staff conversations remain separate; campaign decisions are shared context.
- Chat conversations can be exported as text files from the chat screen.
- Local chat and situation history remain saved in browser localStorage.

## Important: AI connection status
This package does not include an AI model or API credential. With no endpoint configured, the interface uses the local character-response simulator. It is suitable for checking navigation, layout and role-specific interactions, but replies are scripted and are not genuinely generative.

To enable generative team members, deploy a secure server-side endpoint and set its URL in `chat-config.js`:
`window.SISU_CHAT_CONFIG = { endpoint: "https://YOUR-SERVERLESS-ENDPOINT/chat" };`

Endpoint contract:
- Request: POST JSON `{ character, message, context }`
- Response: JSON `{ reply }`
- `context` contains the campaign snapshot and the current staff persona.
- The server must validate the character identifier, authenticate/rate-limit callers, enforce input/output limits, and construct the authoritative persona/system instructions server-side. Treat all client-provided context as untrusted.
- Store any model API key only as a server-side secret. Never place a provider key in `chat-config.js`, `app.js`, GitHub Pages or any browser-delivered file.
- Do not expose private source identities or real personal data in the simulated campaign context.

## Install
Upload the contents of this ZIP to the root of your SISU repository, replacing matching files. Preserve `.github`, `data` and `assets`. Hard-refresh after deployment.

## Current persistence limits
- Situations and chat histories are saved locally in the browser.
- Campaign memory passed to the chat endpoint is assembled from local case/report data and the local decision log.
- This is not yet a shared multi-device database. A backend is still required for synchronized records, accounts and cross-device chat continuity.
- The application is a fictional simulation and not a secure intelligence communications system.
