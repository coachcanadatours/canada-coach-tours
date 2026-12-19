export interface PopularRoute {
  slug: string;
  title: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estimatedDuration: string;
  priceRangeCad: string;
  metaTitle: string;
  metaDescription: string;
  targetKeywords: string[];
  image: string;
  heroSubheadline: string;
  recommendedStops: string[];
  bestFor: string[];
  overviewParagraphs: string[];
  fleetPricingTable: { vehicle: string; capacity: string; oneWayCad: string; roundTripDayCad: string }[];
  faqs: { question: string; answer: string }[];
  originLocationSlug: string;
  destinationLocationSlug: string;
}

export const POPULAR_ROUTES: PopularRoute[] = [
  {
    slug: "toronto-to-niagara-falls",
    title: "Toronto to Niagara Falls Charter Bus",
    origin: "Toronto, ON",
    destination: "Niagara Falls & Niagara-on-the-Lake, ON",
    distanceKm: 130,
    estimatedDuration: "1 hr 45 min – 2 hrs 15 min",
    priceRangeCad: "$1,150 – $1,950 CAD (Round-Trip Day Charter)",
    metaTitle: "Toronto to Niagara Falls Charter Bus Rental (CAD Rates) | Coach Canada Tours",
    metaDescription:
      "Book a private Toronto to Niagara Falls charter bus or Niagara-on-the-Lake winery minibus. Door-to-door GTA pickups, Table Rock drop-off, transparent CAD pricing.",
    targetKeywords: [
      "Toronto to Niagara Falls charter bus",
      "private bus Toronto to Niagara Falls",
      "Toronto to Niagara-on-the-Lake winery bus",
      "Niagara Falls group tour coach from Toronto",
    ],
    image: "/images/dest-niagara.jpg",
    heroSubheadline:
      "Skip crowded public buses and QEW parking stress. Enjoy private door-to-door pickup anywhere in Toronto or Pearson (YYZ) straight to Horseshoe Falls and Niagara wine country.",
    recommendedStops: [
      "Table Rock Welcome Centre & Horseshoe Falls Overlook",
      "Niagara City Cruises Boat Tour",
      "Niagara-on-the-Lake Heritage District",
      "Estate Winery Tasting (Peller Estates, Inniskillin, or Two Sisters)",
      "Floral Clock & Niagara Whirlpool Aero Car",
    ],
    bestFor: [
      "Corporate Conference Spouses & Offsite Excursions",
      "Private Winery & Bridal Party Day Trips",
      "International Visiting Families & Tour Groups",
      "School & University Geography Field Trips",
    ],
    overviewParagraphs: [
      "Travelling along the Queen Elizabeth Way (QEW) from downtown Toronto to Niagara Falls takes under two hours in a modern private motorcoach—and lets your entire group customize its day between Horseshoe Falls, Niagara City Cruises, and afternoon wine tastings in Niagara-on-the-Lake.",
      "Unlike rigid shared tour buses that rush you back on a fixed schedule, a private charter bus waits on standby throughout the day, stores your shopping and winery cases securely under the coach, and drops you right back at your Toronto hotel or restaurant for dinner.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter",
        capacity: "Up to 14",
        oneWayCad: "$650 – $850 CAD",
        roundTripDayCad: "$1,050 – $1,350 CAD",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$850 – $1,100 CAD",
        roundTripDayCad: "$1,250 – $1,650 CAD",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$1,150 – $1,450 CAD",
        roundTripDayCad: "$1,550 – $2,050 CAD",
      },
    ],
    faqs: [
      {
        question: "How much does a private bus from Toronto to Niagara Falls cost?",
        answer:
          "A full-day round-trip private charter from Toronto to Niagara Falls typically ranges from $1,050 CAD for a 14-passenger Sprinter to $1,550–$2,050 CAD for a 56-passenger luxury motorcoach, including driver standby time.",
      },
      {
        question: "Can we combine Niagara Falls and Niagara-on-the-Lake wineries in one day?",
        answer:
          "Yes! Most groups spend the morning at Horseshoe Falls and Niagara City Cruises, then enjoy lunch and 2 winery tastings in Niagara-on-the-Lake before returning to Toronto by early evening.",
      },
    ],
    originLocationSlug: "toronto-charter-bus",
    destinationLocationSlug: "niagara-falls-charter-bus",
  },
  {
    slug: "toronto-to-montreal",
    title: "Toronto to Montreal Coach Rental",
    origin: "Toronto, ON",
    destination: "Montreal, QC",
    distanceKm: 542,
    estimatedDuration: "5 hrs 45 min – 6 hrs 30 min",
    priceRangeCad: "$1,950 – $2,950 CAD (One-Way / Per Day)",
    metaTitle: "Toronto to Montreal Charter Bus & Coach Rental | Coach Canada Tours",
    metaDescription:
      "Private Toronto to Montreal charter coach rentals along Highway 401/20. Ideal for hockey teams, school trips, conferences & tour groups. Bilingual drivers & Wi-Fi.",
    targetKeywords: [
      "Toronto to Montreal coach rental",
      "Toronto to Montreal charter bus",
      "private bus from Toronto to Montreal",
      "group travel Toronto Montreal bus",
    ],
    image: "/images/dest-quebec.jpg",
    heroSubheadline:
      "Canada's busiest intercity corridor made effortless—travel nonstop along Highway 401 and Autoroute 20 with onboard Wi-Fi, power outlets, washrooms, and bilingual drivers.",
    recommendedStops: [
      "Kingston Historic Waterfront & Fort Henry (Midway Break)",
      "Thousand Islands Boat Cruise (Gananoque / Rockport)",
      "ONroute Service Centres (Trenton / Mallorytown) for Quick Refreshments",
      "Old Montreal & Palais des congrès Arrival",
    ],
    bestFor: [
      "Minor, Junior & University Hockey Road Trips",
      "Multi-Day High School French Immersion & Graduation Trips",
      "Corporate Delegations & Trade-Show Teams",
      "Multi-City Eastern Canada Sightseeing Tours",
    ],
    overviewParagraphs: [
      "For groups of 20 to 56 travellers, chartering a private motorcoach from Toronto to Montreal consistently beats the per-person cost and airport hassle of flying YYZ–YUL or juggling VIA Rail group transfers. Every seat includes reclining comfort, power outlets, Wi-Fi, and a clean onboard washroom.",
      "Our drivers know every Highway 401 and Autoroute 20 service plaza, optional Thousand Islands sightseeing detour, and downtown Montreal hotel staging zone—and bilingual English/French operators are available on request.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter",
        capacity: "Up to 14",
        oneWayCad: "$1,450 – $1,850 CAD",
        roundTripDayCad: "$2,400 – $3,100 CAD (Multi-Day)",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$1,750 – $2,250 CAD",
        roundTripDayCad: "$2,900 – $3,800 CAD (Multi-Day)",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$2,100 – $2,850 CAD",
        roundTripDayCad: "$3,600 – $4,900 CAD (Multi-Day)",
      },
    ],
    faqs: [
      {
        question: "How long does a charter bus take from Toronto to Montreal?",
        answer:
          "Allow approximately 6 to 6.5 hours including one 30-minute ONroute refreshment break near Kingston or Trenton.",
      },
      {
        question: "Does a Toronto-to-Montreal charter bus have a washroom and Wi-Fi?",
        answer:
          "Yes. All 46–56 passenger highway motorcoaches on the Toronto–Montreal corridor feature onboard flush washrooms, Wi-Fi, and 110V/USB charging outlets.",
      },
    ],
    originLocationSlug: "toronto-charter-bus",
    destinationLocationSlug: "montreal-coach-hire",
  },
  {
    slug: "vancouver-to-whistler",
    title: "Vancouver to Whistler Group Shuttle",
    origin: "Vancouver / YVR, BC",
    destination: "Whistler Village, BC",
    distanceKm: 125,
    estimatedDuration: "2 hrs – 2 hrs 30 min",
    priceRangeCad: "$950 – $1,850 CAD (One-Way Transfer)",
    metaTitle: "Vancouver to Whistler Private Group Shuttle & Charter Bus | Coach Canada Tours",
    metaDescription:
      "Private Vancouver & YVR Airport to Whistler charter buses, mini-coaches & AWD Sprinters. Winter-certified Sea-to-Sky Highway fleet with ski & bike storage.",
    targetKeywords: [
      "Vancouver to Whistler group shuttle",
      "YVR to Whistler private bus",
      "Vancouver to Whistler charter bus",
      "Sea to Sky group transport",
    ],
    image: "/images/hero-motorcoach.jpg",
    heroSubheadline:
      "Cruise the breathtaking Sea-to-Sky Highway (Highway 99) in a winter-certified private coach or AWD Sprinter—direct from YVR Airport or downtown Vancouver to your Whistler chalet.",
    recommendedStops: [
      "Shannon Falls Provincial Park Photo Stop",
      "Sea to Sky Gondola (Squamish)",
      "Squamish Grocery & Beverage Stop (On Request)",
      "Whistler Village Gateway Loop & Fairmont Chateau Whistler",
    ],
    bestFor: [
      "Ski Clubs & Corporate Winter Retreats",
      "Destination Mountain Weddings in Whistler",
      "Post-Cruise Alaska Sightseeing Groups from Canada Place",
      "Summer Golf & Whistler Bike Park Groups",
    ],
    overviewParagraphs: [
      "Widely ranked among the most scenic coastal mountain highways on Earth, BC's Sea-to-Sky Highway (Highway 99) rewards travellers who can relax and look out panoramic windows instead of gripping a steering wheel through winter snow squalls.",
      "Our Vancouver-to-Whistler private shuttles run year-round directly from Vancouver International Airport (YVR), Canada Place Cruise Terminal, and downtown hotels—with generous underfloor bays for skis, snowboards, golf clubs, and luggage.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter (AWD)",
        capacity: "Up to 14",
        oneWayCad: "$895 – $1,150 CAD",
        roundTripDayCad: "$1,450 – $1,850 CAD",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$1,150 – $1,450 CAD",
        roundTripDayCad: "$1,650 – $2,150 CAD",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$1,450 – $1,850 CAD",
        roundTripDayCad: "$2,100 – $2,650 CAD",
      },
    ],
    faqs: [
      {
        question: "Can we stop at Shannon Falls or Squamish on our private transfer to Whistler?",
        answer:
          "Yes! Because your vehicle is 100% private, we can include a scenic photo stop at Shannon Falls or a 30-minute grocery/beverage pickup in Squamish.",
      },
      {
        question: "Do your YVR-to-Whistler shuttles monitor flight delays?",
        answer:
          "Yes. Our Vancouver dispatch tracks your YVR arrival flight live and adjusts pickup timing automatically.",
      },
    ],
    originLocationSlug: "vancouver-bus-rental",
    destinationLocationSlug: "whistler-group-shuttle",
  },
  {
    slug: "calgary-to-banff",
    title: "Calgary to Banff Private Bus Hire",
    origin: "Calgary / YYC, AB",
    destination: "Banff & Lake Louise, AB",
    distanceKm: 135,
    estimatedDuration: "1 hr 35 min – 2 hrs",
    priceRangeCad: "$950 – $1,850 CAD (One-Way Transfer)",
    metaTitle: "Calgary to Banff Private Charter Bus Hire (YYC & Lake Louise) | Coach Canada Tours",
    metaDescription:
      "Private charter bus hire from Calgary & YYC Airport to Banff, Canmore & Lake Louise. Parks Canada licensed coaches for corporate retreats, ski groups & weddings.",
    targetKeywords: [
      "Calgary to Banff private bus hire",
      "YYC to Banff charter bus",
      "Calgary to Lake Louise group shuttle",
      "private coach Calgary Banff",
    ],
    image: "/images/hero-motorcoach.jpg",
    heroSubheadline:
      "Seamless private transfers and full-day sightseeing charters from Calgary International Airport (YYC) and downtown hotels into the heart of Banff National Park and Lake Louise.",
    recommendedStops: [
      "Canmore Three Sisters Viewpoint & Supply Stop",
      "Banff Avenue, Bow Falls & Fairmont Banff Springs",
      "Banff Gondola (Sulphur Mountain)",
      "Lake Louise Shoreline & Fairmont Chateau Lake Louise",
      "Johnston Canyon or Bow Valley Parkway Wildlife Route",
    ],
    bestFor: [
      "Corporate Conferences & Executive Retreats at Banff Centre / Fairmont",
      "Ski Groups Headed to Banff Sunshine & Lake Louise Ski Resort",
      "Canadian Rockies Multi-Day Sightseeing Tours",
      "Destination Mountain Weddings in Canmore & Banff",
    ],
    overviewParagraphs: [
      "Step off your flight at Calgary International Airport (YYC) and into a warm, panoramic touring coach headed west along the Trans-Canada Highway into the Canadian Rockies. In just 90 minutes, the prairie skyline gives way to the towering limestone walls of the Three Sisters and Mount Rundle.",
      "Coach Canada Tours coordinates both nonstop airport-to-resort transfers and full-day guided Calgary–Banff–Lake Louise sightseeing charters with Parks Canada-compliant operators.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter",
        capacity: "Up to 14",
        oneWayCad: "$850 – $1,100 CAD",
        roundTripDayCad: "$1,350 – $1,750 CAD",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$1,100 – $1,400 CAD",
        roundTripDayCad: "$1,600 – $2,100 CAD",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$1,400 – $1,850 CAD",
        roundTripDayCad: "$1,950 – $2,550 CAD",
      },
    ],
    faqs: [
      {
        question: "Can we extend our Calgary-to-Banff charter bus up to Lake Louise or Jasper?",
        answer:
          "Yes! Lake Louise is just 45 minutes past Banff townsite, and we frequently run multi-day charters continuing up the Icefields Parkway to Jasper National Park.",
      },
      {
        question: "How early do we need to depart Banff to catch a flight at YYC?",
        answer:
          "We recommend departing Banff hotels at least 4 to 4.5 hours prior to international flights at YYC (3.5 hours for domestic flights) to allow comfortable highway travel and airport check-in.",
      },
    ],
    originLocationSlug: "calgary-charter-bus",
    destinationLocationSlug: "banff-charter-bus",
  },
  {
    slug: "montreal-to-quebec-city",
    title: "Montreal to Quebec City Charter Bus",
    origin: "Montreal, QC",
    destination: "Quebec City, QC",
    distanceKm: 255,
    estimatedDuration: "2 hrs 45 min – 3 hrs 15 min",
    priceRangeCad: "$1,350 – $2,250 CAD (Round-Trip Day Charter)",
    metaTitle: "Montreal to Quebec City Charter Bus & Bilingual Coach | Coach Canada Tours",
    metaDescription:
      "Bilingual private charter bus from Montreal (or YUL) to Old Quebec City, Montmorency Falls & Port of Québec cruise terminal. Upfront CAD rates.",
    targetKeywords: [
      "Montreal to Quebec City charter bus",
      "private bus Montreal to Old Quebec",
      "bilingual coach Montreal Quebec City",
    ],
    image: "/images/dest-quebec.jpg",
    heroSubheadline:
      "Journey along the historic St. Lawrence River valley with fluently bilingual drivers—perfect for Old Quebec sightseeing, school trips, and cruise terminal transfers.",
    recommendedStops: [
      "Montmorency Falls Park (83m Waterfall Overlook)",
      "Old Quebec City (Place Royale & Château Frontenac)",
      "Île d'Orléans Culinary & Cider Route",
      "Port of Québec Cruise Terminal",
    ],
    bestFor: [
      "Autumn Foliage & Historic Sightseeing Groups",
      "St. Lawrence Cruise Ship Airport Transfers (YUL ↔ Port of Québec)",
      "School Immersion Trips & Corporate Incentives",
    ],
    overviewParagraphs: [
      "Just under three hours northeast of Montreal along Autoroute 40 (Chemin du Roy) or Autoroute 20, Old Quebec City is one of Canada's favourite group day trips and multi-day extensions. Our bilingual Quebec drivers handle municipal bus permits so your group steps right into the heart of UNESCO-listed Vieux-Québec.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter",
        capacity: "Up to 14",
        oneWayCad: "$950 – $1,200 CAD",
        roundTripDayCad: "$1,350 – $1,650 CAD",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$1,200 – $1,500 CAD",
        roundTripDayCad: "$1,650 – $2,050 CAD",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$1,500 – $1,900 CAD",
        roundTripDayCad: "$1,950 – $2,450 CAD",
      },
    ],
    faqs: [
      {
        question: "Can we visit both Montmorency Falls and Old Quebec on a day trip from Montreal?",
        answer:
          "Yes. Departing Montreal at 8:00 AM gives your group ample time for Montmorency Falls, a leisurely afternoon in Old Quebec, and return to Montreal by 8:00 PM.",
      },
    ],
    originLocationSlug: "montreal-coach-hire",
    destinationLocationSlug: "quebec-city-coach-hire",
  },
  {
    slug: "ottawa-to-montreal",
    title: "Ottawa to Montreal Charter Coach",
    origin: "Ottawa, ON",
    destination: "Montreal, QC",
    distanceKm: 200,
    estimatedDuration: "2 hrs 10 min – 2 hrs 30 min",
    priceRangeCad: "$1,150 – $1,950 CAD (Round-Trip Day Charter)",
    metaTitle: "Ottawa to Montreal Charter Bus & Bilingual Coach Hire | Coach Canada Tours",
    metaDescription:
      "Fast, reliable Ottawa to Montreal private charter buses with bilingual drivers. Ideal for federal delegations, hockey teams, YUL airport transfers & school trips.",
    targetKeywords: [
      "Ottawa to Montreal charter bus",
      "private coach Ottawa Montreal",
      "Ottawa to YUL airport group shuttle",
    ],
    image: "/images/fleet-executive-interior.jpg",
    heroSubheadline:
      "Direct Highway 417 / Autoroute 40 executive coach charters linking Canada's capital with downtown Montreal, Palais des congrès, and Montréal-Trudeau Airport (YUL).",
    recommendedStops: [
      "Direct YUL Airport Terminal Drop-Off (Under 2 Hours)",
      "Downtown Montreal & Old Port",
      "Bell Centre & Olympic Park Arenas",
      "Parc Omega Wildlife Stop (Montebello Option)",
    ],
    bestFor: [
      "Ottawa Groups Catching International Flights at YUL",
      "Bilingual Government & Association Delegations",
      "Eastern Ontario & Quebec Hockey Tournaments",
    ],
    overviewParagraphs: [
      "Connecting Ottawa and Montreal in just over two hours, this corridor is heavily travelled by federal departments, university sports squads, and Ottawa tour groups flying internationally via Montréal-Trudeau (YUL). Travel productively with Wi-Fi, 110V outlets, and bilingual drivers.",
    ],
    fleetPricingTable: [
      {
        vehicle: "14-Passenger Executive Sprinter",
        capacity: "Up to 14",
        oneWayCad: "$750 – $950 CAD",
        roundTripDayCad: "$1,150 – $1,450 CAD",
      },
      {
        vehicle: "24–33 Passenger Mini-Coach",
        capacity: "24 – 33",
        oneWayCad: "$950 – $1,250 CAD",
        roundTripDayCad: "$1,400 – $1,750 CAD",
      },
      {
        vehicle: "56-Passenger Luxury Motorcoach",
        capacity: "Up to 56",
        oneWayCad: "$1,250 – $1,650 CAD",
        roundTripDayCad: "$1,750 – $2,200 CAD",
      },
    ],
    faqs: [
      {
        question: "Do you run private group transfers from Ottawa directly to YUL Airport?",
        answer:
          "Yes! YUL is located on Montreal's West Island, making it an easy 1 hour 55 minute direct charter ride from downtown Ottawa.",
      },
    ],
    originLocationSlug: "ottawa-coach-charter",
    destinationLocationSlug: "montreal-coach-hire",
  },
];

export function getRouteBySlug(slug: string): PopularRoute | undefined {
  return POPULAR_ROUTES.find((r) => r.slug === slug);
}
