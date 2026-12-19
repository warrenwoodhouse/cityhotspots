# City Hotspots architecture

## Product rule

Discovery surfaces unvisited and unrated places first.

Popular venues remain available in the Popular tab and continue to earn visited points, but popularity must not bury undiscovered places in the main feed.

## Approved defaults

Approved by Warren Woodhouse on 19 December 2026:

1. GitHub Pages frontend; Cloudflare Workers + D1 backend.
2. No device location collected at launch.
3. Minimum age 16+, with no date of birth collected.
4. Display name, picture, points, badges and star ratings may be public; check-in history, email and Meta ID stay private.
5. Star ratings only at launch; no written reviews.
6. Deleted or anonymised within 30 days after account deletion; security logs up to 90 days; support/privacy/deletion records up to two years; inactive warning at 24 months and deletion at 36 months.
7. One scoring check-in per venue per day, diminishing repeat points, daily cap, server-side points decisions once the backend is live.
8. Browsing without an account; optional email; essential messages only; no marketing, analytics or tracking cookies.

## Frontend

The GitHub Pages frontend is deliberately framework-free:

- `index.html`
- `assets/styles.css`
- `assets/data.js`
- `assets/app.js`
- `assets/config.js`
- `manifest.webmanifest`
- `service-worker.js`

Guest progress is stored in `localStorage` until the backend is live. Guest data is not shared between browsers or devices.

## Backend

The backend scaffold in `backend/` targets Cloudflare Workers + D1 on free tiers.

The backend is responsible for:

- Verifying Meta access tokens server-side
- Holding the Meta App Secret in secret storage
- Sessions
- Shared users, venues, check-ins, ratings, points and badges
- Anti-farming rules
- Account/data deletion
- Meta data-deletion callback
- Security logging within the approved retention period

The frontend must never decide final account points once shared accounts are live. Points decisions move server-side.

## Data model

See `backend/schema.sql`.

Core tables:

- `users`
- `venues`
- `check_ins`
- `ratings`
- `badges`
- `user_badges`
- `sessions`
- `deletion_requests`

## Launch sequence

1. Publish the GitHub Pages frontend in guest mode.
2. Create the free Meta developer app.
3. Deploy the Cloudflare Worker and D1 database.
4. Store the Meta App Secret as a Worker secret.
5. Add the public Meta App ID and Worker URL to `assets/config.js`.
6. Test Meta login with test users.
7. Test deletion end to end.
8. Publish the final privacy wording with controller name and monitored contact.
9. Switch Meta login to Live.
