# Adding real venues

City Hotspots currently ships with fictional prototype venues so the discovery, points and badge mechanics can be tested safely.

## Map links

Each venue card can open a search in Google Maps or Apple Maps using the venue name, area and city. These are outbound search links only. City Hotspots does not copy Google Maps or Apple Maps listings, reviews, photos or ratings into its own database.

## Why not scrape Google Maps or Apple Maps?

Do not scrape or bulk-copy listings from Google Maps or Apple Maps into City Hotspots. Their data has terms, attribution, caching and API-key requirements. Copying listings into a public GitHub repository could breach those terms and would quickly become stale.

## Recommended real-venue routes

1. **Venue and community submissions** — let local people and venues submit places for moderation. This fits City Hotspots' undiscovered-first purpose.
2. **OpenStreetMap** — use OpenStreetMap data with correct attribution and licence compliance, or query suitable open data through a backend job rather than hammering public endpoints from every visitor's browser.
3. **Google Places API** — use a properly configured Google Cloud project and API key, follow Google's terms, attribution and caching rules, and keep restricted keys out of public code where required.
4. **Apple MapKit JS** — use an Apple Developer account, MapKit JS token and Apple's terms if Apple Maps search/display is added directly to the app.
5. **Local partnerships** — tourism boards, councils, markets, libraries and venue associations can supply maintained listings.

## Suggested venue record

Real venues should include:

- Stable City Hotspots slug
- Name
- City and area
- Category
- Short original description
- Address or approximate area, where the venue consents to publication
- External map search query or provider place ID, stored only where the provider's terms allow it
- Source and last-verified date
- Moderation status

## Discovery rule

Real venues must preserve the core City Hotspots rule: unvisited and unrated places surface first. Popularity data from another platform must not bury undiscovered venues in the main feed.


## Imported OpenStreetMap venues

On 19 December 2026, 96 named real venues were imported from OpenStreetMap search results across the sixteen launch cities. Each imported record keeps its OpenStreetMap type and ID, coordinates, and source attribution. Real place data © OpenStreetMap contributors, available under the Open Database License (ODbL).
