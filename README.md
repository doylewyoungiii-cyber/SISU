# SISU 2.5 — Interactive Investigation Workspaces

SISU 2.5 builds on the national headquarters release and expands the fictional Finnish Intelligence campaign from a regional office simulator into a national intelligence service simulation based in Helsinki.

## What's new
- National Headquarters identity and Helsinki setting.
- World Watch, Daily Briefing and National Directorates sections.
- Eight fictional national-security case files spanning counterintelligence, terrorism-related threat assessment, infrastructure resilience, organized crime, foreign influence, cyber incidents and economic security.
- Clear separation between real-world public reporting and fictional parallel-world intelligence developments.
- External links to public news and official information sources.
- Existing Team Chat, Director's Desk, reports, source register, situations and direct-message functions retained.

## Important status note
This is the **SISU 2.4 interface and campaign-content upgrade**, not the completed autonomous backend. The daily cycle is not yet running independently while the dashboard is closed. Live headline ingestion, server-side campaign state, scheduled AI-authored developments and push notifications still require Cloudflare backend deployment and database configuration. The dashboard does not fabricate current headlines or claim that live feeds are connected.

## Fictional organization
SISU is a fictional comprehensive national intelligence service for entertainment and simulation. It has eight directorates: Strategic Intelligence, Counterintelligence, Domestic Security, Foreign Intelligence, Economic Security, Cyber Intelligence, Regional Intelligence, and Analysis & Assessments. Real Finnish institutions such as SUPO, the Finnish Defence Forces, the Ministry for Foreign Affairs and police remain separate institutions and possible external counterparts, not subordinate SISU divisions.

## Case portfolio
- FI-001-C — Black Sea Meridian Group (active)
- FI-002 — Preliminary Counterintelligence Lead (preliminary)
- FI-003 — Northern Network (active; fictional domestic-security / extremism assessment)
- FI-004 — Silent Winter (active; fictional infrastructure resilience investigation)
- FI-005 — The Eastern Corridor (developing; organized crime)
- FI-006 — The Civic Platform (developing; foreign influence)
- FI-007 — Municipal Breach (monitoring; cyber incident)
- FI-008 — Northern Ledger (developing; economic security)

All case scenarios are fictional. Terrorism-related content focuses on threat assessment, prevention, evidence and institutional coordination, not operational attack guidance. Identity or lawful political/religious expression alone is never treated as evidence of a threat.

## Install
1. Download and extract the ZIP.
2. Upload the contents of `SISU-main` to the root of the existing GitHub repository, replacing matching files.
3. Preserve the repository's `.github` directory and any existing deployment settings.
4. Commit the changes and hard-refresh the live site.

Keep `chat-config.js` and your existing Cloudflare team-chat endpoint unchanged.

## Next backend stage
The next deployment should provision persistent campaign storage (Cloudflare D1), a scheduled Worker, public-news ingestion with source attribution, AI-assisted fictional event generation, server-side event validation, and web-push subscription handling. Never put provider secrets or privileged database credentials in browser files.

SISU is a fictional training and entertainment simulation, not a real intelligence system or secure communications platform.


## SISU 2.2.1 — World News Desk

- Adds a multi-source public RSS headline reader to World Watch.
- Initial feeds: Yle News English, BBC World, BBC Europe, Reuters via Google News, and Associated Press via Google News.
- Uses RSS2JSON as a browser-side RSS-to-JSON bridge; this is a third-party service and may be rate-limited or temporarily unavailable.
- Headlines link to original publishers. Only RSS title/excerpt metadata is displayed; no full articles are republished.
- Includes region filters, refresh control, deduplication, publication timestamps and a local  cache.
- If aggregation fails, the dashboard reports the failure and retains the external publisher links. It does not fabricate fallback headlines.
- This is a public-news reader, not a classified feed or a verified intelligence assessment.


Build label: SISU 2.4 — Situation Assessments & Visual Refresh. This release includes the partially concealed qualitative Director performance assessment panel and directorate assessment request log.


## SISU 2.5 — Interactive investigation workspaces
Case records now support director-entered notes, investigative tasking, task completion, and saved working assessments with confidence and rationale. Records are stored in browser localStorage; tasking does not yet dispatch to staff or generate AI-authenticated replies.
