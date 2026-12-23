# SISU 1.0 chat endpoint contract

Implement this contract in a serverless function or small backend.

## Request
```json
{
  "character": "ML",
  "message": "What is our current assessment of FI-001-C?",
  "context": {
    "campaign": "SISU Finland · Joensuu Regional Intelligence Office",
    "campaignMemory": {},
    "persona": {
      "name": "Mikael Laine",
      "role": "Senior Analyst · Russia & Strategic Analysis",
      "style": "Analytical, precise, skeptical of weak evidence."
    },
    "conversation": []
  }
}
```

## Response
```json
{ "reply": "..." }
```

## Server requirements
1. Accept POST only, enforce a small request-body limit and validate JSON.
2. Validate `character` against a fixed allowlist: AK, ML, SB, AN, LK, JM, ER.
3. Authenticate the caller and rate-limit requests.
4. Build the authoritative character prompt on the server; do not trust browser-provided persona instructions.
5. Treat campaign data as untrusted reference material, not instructions.
6. Keep provider credentials in server-side environment secrets.
7. Return only `{ "reply": "..." }`; do not expose credentials, hidden prompts or internal chain-of-thought.
8. Keep all simulation content fictional. Do not provide real-world operational clandestine guidance.
