# SISU 0.9 — Team Chat

## New in 0.9
- Team Chat navigation and dedicated communications workspace.
- Individual channels for Aino Korhonen, Mikael Laine, Sofia Berg, Antti Nieminen, Leena Kallio, Jari Mäkinen and Emilia Rantanen.
- Distinct character profiles and role-specific responses.
- Conversation history saved locally in the browser.
- Optional secure AI endpoint integration.

## Important distinction
The default build uses a local scripted simulation response engine. It is useful for testing the interface and persona routing, but it is not a generative AI model and does not create genuinely new answers. The interface displays a note when this local mode is used.

To enable genuinely generative conversations, configure a secure server-side endpoint and set its URL in `chat-config.js`. The endpoint should accept POST JSON:
`{ "character": "AK", "message": "...", "context": { ... } }`
and return JSON:
`{ "reply": "..." }`

Do not place an OpenAI API key, Supabase service-role key, or other secret in `chat-config.js` or any browser-delivered file. The endpoint must hold credentials server-side, validate requests, enforce rate limits, and construct the system prompt/persona on the server. Treat the browser-supplied context as untrusted input. Keep all character data fictional and restrict responses to the SISU simulation.

## Deployment
Upload the contents of this folder to the root of the SISU GitHub repository, replacing matching files. Preserve `.github`, `data` and `assets`. Hard-refresh after deployment.

## Persistence and limitations
Chat history is stored in browser localStorage and remains on that browser/device. It is not synchronized across devices. The chat is fictional simulation dialogue, not real secure messaging or real intelligence reporting.
