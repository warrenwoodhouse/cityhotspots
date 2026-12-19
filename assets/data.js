window.CITY_HOTSPOTS_DATA = {
  cities: ["London", "Manchester", "Edinburgh", "Bristol"],
  categories: ["Café", "Park", "Bakery", "Pub", "Gallery", "Bookshop", "Market", "Restaurant"],
  badges: [
    { id: "first-steps", name: "First Steps", icon: "👣", description: "Check in anywhere for the first time.", target: 1 },
    { id: "pioneer", name: "Pioneer", icon: "🚩", description: "Be the first person ever to check in at a venue.", target: 1 },
    { id: "gem-hunter", name: "Hidden Gem Hunter", icon: "💎", description: "Pioneer 3 never-visited venues.", target: 3 },
    { id: "regular", name: "The Regular", icon: "🔁", description: "Visit the same venue 5 times.", target: 5 },
    { id: "city-hopper", name: "City Hopper", icon: "🚆", description: "Check in across 3 different cities.", target: 3 },
    { id: "cafe-connoisseur", name: "Café Connoisseur", icon: "☕", description: "Visit 3 cafés or bakeries.", target: 3 },
    { id: "culture-vulture", name: "Culture Vulture", icon: "🎨", description: "Visit 3 galleries or bookshops.", target: 3 },
    { id: "local-legend", name: "Local Legend", icon: "👑", description: "Earn 300 points.", target: 300 }
  ],
  venues: [
    { slug: "the-corner-cafe", name: "The Corner Café", city: "London", area: "Central", category: "Café", blurb: "A tiny corner spot with mismatched chairs and a chalkboard menu that changes whenever the owner feels like it.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "willow-park", name: "Willow Park", city: "London", area: "Northgate", category: "Park", blurb: "A pocket park hidden behind the high street, all willow shade and one very contested bench.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "crumb-and-craft", name: "Crumb & Craft Bakery", city: "London", area: "Riverside", category: "Bakery", blurb: "Sourdough by day, baking classes by night. A handful of people have found it; nobody has rated it yet.", visitedPoints: 20, rating: null, ratingCount: 0, bountyPoints: 35 },
    { slug: "the-crown-and-anchor", name: "The Crown & Anchor", city: "London", area: "Old Town", category: "Pub", blurb: "The famous one. Queues out the door, every guidebook in the city, and visited points to match.", visitedPoints: 840, rating: 4.6, ratingCount: 212, bountyPoints: 25 },
    { slug: "northern-roast", name: "Northern Roast", city: "Manchester", area: "Mill District", category: "Café", blurb: "A roastery café in a converted mill that opened quietly and told almost nobody.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "the-risograph-room", name: "The Risograph Room", city: "Manchester", area: "Arts Quarter", category: "Gallery", blurb: "Risograph prints, zines, and a back room that smells of ink. Completely undiscovered so far.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "chapter-and-verse", name: "Chapter & Verse", city: "Manchester", area: "University Side", category: "Bookshop", blurb: "Second-hand books stacked to the ceiling and a cat who owns the poetry section.", visitedPoints: 45, rating: null, ratingCount: 0, bountyPoints: 35 },
    { slug: "makers-market", name: "The Makers' Market", city: "Manchester", area: "Canal Side", category: "Market", blurb: "Weekend stalls from local makers along the canal. Getting known, but far from crowded.", visitedPoints: 130, rating: 4.2, ratingCount: 18, bountyPoints: 25 },
    { slug: "the-wee-bakery", name: "The Wee Bakery", city: "Edinburgh", area: "Leith Walk", category: "Bakery", blurb: "Six seats, one oven, and morning rolls that sell out before most people wake up.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "the-fiddlers-rest", name: "The Fiddler's Rest", city: "Edinburgh", area: "Old Town", category: "Pub", blurb: "A snug pub down a close where the session musicians outnumber the customers.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "botanical-corner", name: "Botanical Corner", city: "Edinburgh", area: "Southside", category: "Park", blurb: "A walled garden the size of a tennis court, planted and tended by the street that surrounds it.", visitedPoints: 75, rating: 4.4, ratingCount: 9, bountyPoints: 25 },
    { slug: "castle-view-kitchen", name: "Castle View Kitchen", city: "Edinburgh", area: "Castle Rock", category: "Restaurant", blurb: "The postcard view and the waiting list to prove it. Everyone has been; everyone has rated it.", visitedPoints: 620, rating: 4.8, ratingCount: 340, bountyPoints: 25 },
    { slug: "the-weekend-market", name: "The Weekend Market", city: "Bristol", area: "Harbour Side", category: "Market", blurb: "A new Saturday market on the harbour that hasn't made it into anyone's routine yet.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "ink-and-paper", name: "Ink & Paper", city: "Bristol", area: "Old Market", category: "Bookshop", blurb: "Stationery, small-press comics, and a letterpress in the window. No visitors on record.", visitedPoints: 0, rating: null, ratingCount: 0, bountyPoints: 50 },
    { slug: "the-glasshouse", name: "The Glasshouse", city: "Bristol", area: "Hilltop", category: "Gallery", blurb: "Exhibitions inside a Victorian glasshouse, among the ferns. Found by a few, rated by none.", visitedPoints: 35, rating: null, ratingCount: 0, bountyPoints: 35 },
    { slug: "harbour-lights", name: "Harbour Lights Café", city: "Bristol", area: "Harbour Side", category: "Café", blurb: "The harbour's beloved brunch queue. Lovely, well rated, and very much discovered.", visitedPoints: 260, rating: 4.5, ratingCount: 64, bountyPoints: 25 }
  ]
};
