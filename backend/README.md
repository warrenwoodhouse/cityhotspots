# City Hotspots backend scaffold

This folder contains a Cloudflare Workers + D1 starting point. It is **not deployed** by committing it to GitHub.

GitHub Pages cannot run this backend or hold secrets. Deploy it separately on Cloudflare’s free tier.

## Files

- `worker.js` — Worker entry point and API scaffold
- `schema.sql` — D1 tables
- `wrangler.toml.example` — example configuration without secrets

## Before deploying

1. Create a free Cloudflare account.
2. Create a D1 database for City Hotspots.
3. Copy `wrangler.toml.example` to your private deployment configuration and fill in the database ID.
4. Apply `schema.sql` to D1.
5. Store secrets with Wrangler or the Cloudflare dashboard:
   - `META_APP_SECRET`
   - `SESSION_SECRET`
6. Set non-secret variables:
   - `META_APP_ID`
   - `ALLOWED_ORIGIN` — for example `https://warrenwoodhouse.github.io`
7. Deploy the Worker.
8. Add the Worker URL and public Meta App ID to `../assets/config.js`.
9. Test with Meta test users before switching Meta login to Live.

## Security rules

- Never commit `META_APP_SECRET`.
- Never commit `SESSION_SECRET`.
- Never trust points, badges or check-in eligibility sent by the browser.
- Verify Meta tokens server-side against the configured App ID.
- Keep check-in history, email and Meta ID private.
- Implement deletion and Meta’s deletion callback before public launch.

## Current scaffold status

Implemented:

- Health endpoint
- CORS handling for the configured origin
- Meta token verification shape using Graph API `debug_token`
- D1 schema

Still required before public launch:

- Complete session creation and revocation
- User upsert and guest-progress claiming
- Venue/check-in/rating APIs
- Server-side points and badge awards
- Anti-farming enforcement
- Account deletion
- Meta signed-request deletion callback verification
- Rate limiting and abuse controls
- Production tests
