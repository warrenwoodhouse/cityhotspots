# City Hotspots

City Hotspots is a PWA by Warren Woodhouse that surfaces **unvisited and unrated places first**, instead of letting already-popular venues dominate discovery.

People check in at venues, earn points and badges, and give venues visited points. The twist is that overlooked places glow first: a café nobody has found yet should not have to compete with the famous place everyone already knows.

Live site: <https://warrenwoodhouse.github.io/cityhotspots/>

Original idea page: <https://warrenwoodhouse.github.io/cityhotspots/idea/>

## Current status

This repository contains the GitHub Pages-ready frontend and a backend scaffold.

Working now in guest mode:

- Undiscovered-first discovery feed
- Separate Popular tab
- City, category and search filters
- Sixteen fictional prototype venues across London, Manchester, Edinburgh and Bristol
- Check-ins saved in the browser
- Points, diminishing repeat points and a daily cap
- Venue visited points
- Star ratings after check-in
- Explorer passport and eight badges
- Reset and local-data deletion
- PWA manifest, icons, offline page and service worker

Prepared but not live yet:

- Continue with Meta login
- Shared accounts, check-ins, ratings, points and badges
- Cloudflare Workers + D1 backend
- Meta data-deletion callback

Meta login must not be switched on until the backend is deployed and the public Meta App ID plus backend address are added to `assets/config.js`.

## Repository layout

```text
.
├── index.html                  # City Hotspots PWA
├── idea/
│   └── index.html              # Original idea page, preserved
├── assets/
│   ├── app.js                  # Guest-mode app logic
│   ├── config.js               # Public configuration only
│   ├── data.js                 # Prototype venues and badges
│   └── styles.css
├── icons/
├── manifest.webmanifest
├── service-worker.js
├── offline.html
├── privacy.html
├── data-deletion.html
├── docs/
│   ├── ARCHITECTURE.md
│   └── GITHUB-PAGES-AND-META-LOGIN.md
└── backend/
    ├── README.md
    ├── worker.js               # Cloudflare Worker scaffold
    ├── schema.sql              # D1 database schema
    └── wrangler.toml.example
```

## Important security rule

Never commit any of these to this repository:

- Meta App Secret
- Meta password
- Access tokens
- Cloudflare API tokens
- Database credentials
- Private keys

The Meta **App ID** is public configuration. The Meta **App Secret** belongs only in backend secret storage, such as Cloudflare Worker secrets.

## Hosting plan

- **GitHub Pages** hosts the static PWA.
- **Cloudflare Workers + D1** is the approved free-tier backend plan.
- Meta login uses a free Meta developer account and Meta’s own OAuth consent flow.
- Badges and points are stored by City Hotspots against the user’s Meta user ID. Meta does not provide a way to write City Hotspots badges directly onto a Meta profile.

See:

- [`docs/GITHUB-PAGES-AND-META-LOGIN.md`](docs/GITHUB-PAGES-AND-META-LOGIN.md)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`backend/README.md`](backend/README.md)
