export interface LocationHub {
  slug: string;
  city: string;
  province: "Ontario" | "Quebec" | "British Columbia" | "Alberta";
  provinceCode: "ON" | "QC" | "BC" | "AB";
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  targetKeywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  image: string;
  airportCodes: string[];
  bilingualAvailable: boolean;
  startingRateCad: string;
  localLandmarks: string[];
  popularTripsFromCity: string[];
  whyChooseLocal: { title: string; description: string }[];
  localCopySections: { heading: string; paragraphs: string[] }[];
  relatedRouteSlugs: string[];
  faqs: { question: string; answer: string }[];
  geo: { lat: number; lng: number };
}

export const LOCATIONS: LocationHub[] = [
  {
    slug: "toronto-charter-bus",
    city: "Toronto & GTA",
    province: "Ontario",
    provinceCode: "ON",
    navLabel: "Toronto / GTA",
    metaTitle: "Toronto Charter Bus Rental & Coach Hire (GTA, YYZ, YTZ) | Coach Canada Tours",
    metaDescription:
      "Rent a luxury charter bus in Toronto & the GTA with driver. Serving Pearson (YYZ), Billy Bishop (YTZ), Metro Toronto Convention Centre & Niagara day trips. CAD quotes.",
    targetKeywords: [
      "Toronto charter bus rental",
      "coach bus hire Toronto GTA",
      "Toronto Pearson YYZ group shuttle",
      "private bus rental Toronto",
    ],
    heroHeadline: "Toronto & GTA Charter Bus Rentals With Professional Drivers",
    heroSubheadline:
      "CVOR-certified 56-passenger motorcoaches, minibuses, and executive Sprinters across Downtown Toronto, Mississauga, Vaughan, Markham, Pearson (YYZ), and Billy Bishop (YTZ).",
    image: "/images/fleet-sprinter.jpg",
    airportCodes: ["YYZ (Toronto Pearson)", "YTZ (Billy Bishop)", "YHM (Hamilton)"],
    bilingualAvailable: true,
    startingRateCad: "From $155 CAD / hr",
    localLandmarks: [
      "Metro Toronto Convention Centre (MTCC)",
      "Toronto Pearson International Airport (YYZ)",
      "Billy Bishop Toronto City Airport (YTZ)",
      "Scotiabank Arena & Rogers Centre",
      "Enercare Centre at Exhibition Place",
      "CN Tower, Harbourfront & Distillery District",
      "Royal Ontario Museum (ROM) & University of Toronto",
    ],
    popularTripsFromCity: [
      "Toronto to Niagara Falls & Niagara-on-the-Lake Wineries",
      "Toronto to Montreal & Ottawa Intercity Charters",
      "Toronto to Blue Mountain & Muskoka Corporate Retreats",
      "YYZ Airport to Downtown Toronto Hotel Shuttles",
    ],
    whyChooseLocal: [
      {
        title: "YYZ & YTZ Airport Experts",
        description:
          "Pre-authorized commercial staging at Toronto Pearson Terminals 1 & 3 plus seamless pickup outside the Billy Bishop ferry terminal.",
      },
      {
        title: "Downtown Toronto Venue Access",
        description:
          "Seasoned GTA drivers navigate Gardiner Expressway traffic, Bremner Blvd coach bays, and Financial District hotel loading zones smoothly.",
      },
      {
        title: "Top Ontario CVOR Safety Rating",
        description:
          "Full Ministry of Transportation Ontario (MTO) compliance with rigorous preventive maintenance and $10M CAD liability coverage.",
      },
    ],
    localCopySections: [
      {
        heading: "Group Transportation Engineered for Greater Toronto Traffic & Venues",
        paragraphs: [
          "Coordinating a corporate conference at the Metro Toronto Convention Centre, an arena outing to Scotiabank Arena, or an international arrival at Toronto Pearson (YYZ) requires drivers who know every bus bay, Gardiner exit, and downtown staging regulation in the GTA.",
          "Coach Canada Tours dispatches late-model 14-passenger Mercedes Sprinters, 24–33 passenger mini-coaches, and 56-passenger Prevost motorcoaches across Toronto, Mississauga, Brampton, Oakville, Vaughan, Markham, and Scarborough—all backed by upfront CAD quotes with no hidden fuel surprises.",
        ],
      },
      {
        heading: "Gateway to Niagara Falls, Blue Mountain, Ottawa & Montreal",
        paragraphs: [
          "Beyond city shuttles, our Toronto hub is Canada's busiest departure point for winery weddings in Niagara-on-the-Lake, ski weekends at Blue Mountain, school trips to Ottawa, and multi-day tours along Highway 401 to Montreal and Quebec City.",
        ],
      },
    ],
    relatedRouteSlugs: ["toronto-to-niagara-falls", "toronto-to-montreal"],
    faqs: [
      {
        question: "How much is a charter bus rental in Toronto?",
        answer:
          "Toronto charter bus rentals typically start at $155–$225 CAD/hour (with a 4- to 5-hour minimum) or $1,450–$2,300 CAD per full day for a 56-passenger motorcoach, depending on season, route, and wait time.",
      },
      {
        question: "Where do charter buses pick up at Toronto Pearson Airport (YYZ)?",
        answer:
          "Our drivers stage in the authorized GTAA commercial bus compound and pull directly into the Terminal 1 or Terminal 3 commercial charter bus bays as soon as your group has collected its luggage.",
      },
    ],
    geo: { lat: 43.6532, lng: -79.3832 },
  },
  {
    slug: "ottawa-coach-charter",
    city: "Ottawa",
    province: "Ontario",
    provinceCode: "ON",
    navLabel: "Ottawa",
    metaTitle: "Ottawa Coach Charter & Bus Rental | Parliament Hill, YOW & School Trips",
    metaDescription:
      "Bilingual charter bus rentals in Ottawa–Gatineau. Specializing in Parliament Hill tours, school board field trips, Rogers Centre Ottawa conferences & YOW transfers.",
    targetKeywords: [
      "Ottawa coach charter",
      "Ottawa charter bus rental",
      "Parliament Hill school trip bus",
      "bilingual bus rental Ottawa Gatineau",
    ],
    heroHeadline: "Ottawa–Gatineau Coach Charters & Bilingual Group Transport",
    heroSubheadline:
      "Trusted by Canadian school boards, federal government delegations, and event planners for Parliament Hill tours, Rogers Centre Ottawa conferences, and Ottawa Airport (YOW) transfers.",
    image: "/images/dest-quebec.jpg",
    airportCodes: ["YOW (Ottawa Macdonald-Cartier)"],
    bilingualAvailable: true,
    startingRateCad: "From $145 CAD / hr",
    localLandmarks: [
      "Parliament Hill & National War Memorial",
      "Rogers Centre Ottawa (formerly Shaw Centre)",
      "Canadian Museum of History (Gatineau) & National Gallery",
      "Canadian War Museum & ByWard Market",
      "Ottawa International Airport (YOW)",
      "Kanata North Tech Park & University of Ottawa / Carleton",
    ],
    popularTripsFromCity: [
      "Ottawa to Montreal Intercity Coach Transfers",
      "Multi-Day School Board Educational Tours in the National Capital",
      "Kanata North Employee Shuttles & Federal Delegation Transfers",
      "Ottawa to Mont-Tremblant & Quebec City Excursions",
    ],
    whyChooseLocal: [
      {
        title: "Fluently Bilingual EN/FR Drivers",
        description:
          "Seamless English and French communication for National Capital Region federal agencies, school boards, and Ottawa–Gatineau crossings.",
      },
      {
        title: "Parliament Hill & Museum Staging Know-How",
        description:
          "Drivers versed in NCC motorcoach drop-off zones along Wellington Street, Confederation Boulevard, and museum bus bays.",
      },
      {
        title: "School Board Approved Safety",
        description:
          "Vetted operators with Vulnerable Sector Screening, 3-point seat belts, and impeccable CVOR safety records.",
      },
    ],
    localCopySections: [
      {
        heading: "Canada's Capital Charter Specialists for Schools & Government",
        paragraphs: [
          "Every spring and autumn, thousands of Canadian students arrive in Ottawa to visit Parliament Hill, the Supreme Court of Canada, and the Canadian Museum of History across the river in Gatineau. Our Ottawa operations team coordinates school board charters, hotel transfers, and tight timed-entry museum itineraries with precision.",
          "For diplomatic visitors, corporate conferences at Rogers Centre Ottawa, and tech commuters in Kanata North, our executive coaches and Sprinter vans deliver quiet, bilingual service across both Ontario and Quebec.",
        ],
      },
    ],
    relatedRouteSlugs: ["ottawa-to-montreal", "toronto-to-montreal"],
    faqs: [
      {
        question: "Can our Ottawa charter bus cross into Gatineau for museum visits?",
        answer:
          "Yes. Our National Capital fleet holds full Ontario and Quebec operating authorities, making crossings to the Canadian Museum of History and Gatineau Park seamless.",
      },
      {
        question: "Are bilingual English/French drivers standard in Ottawa?",
        answer:
          "Yes, bilingual drivers are readily available throughout Ottawa–Gatineau—just note your preference when requesting your free CAD quote.",
      },
    ],
    geo: { lat: 45.4215, lng: -75.6972 },
  },
  {
    slug: "niagara-falls-charter-bus",
    city: "Niagara Falls",
    province: "Ontario",
    provinceCode: "ON",
    navLabel: "Niagara Falls",
    metaTitle: "Niagara Falls & Niagara-on-the-Lake Charter Bus Rental | Coach Canada Tours",
    metaDescription:
      "Private charter buses & winery shuttle minibuses in Niagara Falls and Niagara-on-the-Lake. Ideal for wedding shuttles, Fallsview conferences & sightseeing tours.",
    targetKeywords: [
      "Niagara Falls charter bus",
      "Niagara-on-the-Lake wedding shuttle bus",
      "Niagara winery tour minibus",
      "Fallsview group bus rental",
    ],
    heroHeadline: "Niagara Falls & Niagara-on-the-Lake Charter Bus Rentals",
    heroSubheadline:
      "From boutique wine-country wedding shuttles to 56-passenger sightseeing coaches at Horseshoe Falls and the Niagara Falls Convention Centre.",
    image: "/images/dest-niagara.jpg",
    airportCodes: ["YYZ (Toronto Pearson)", "YHM (Hamilton)", "BUF (Cross-Border Option)"],
    bilingualAvailable: true,
    startingRateCad: "From $145 CAD / hr",
    localLandmarks: [
      "Horseshoe Falls & Table Rock Welcome Centre",
      "Niagara City Cruises & Journey Behind the Falls",
      "Niagara Falls Convention Centre & Fallsview Casino Resort",
      "Niagara-on-the-Lake Old Town & Wine Route Estates",
      "Clifton Hill & Niagara Parks Botanical Gardens",
    ],
    popularTripsFromCity: [
      "Niagara-on-the-Lake Private Estate Winery Tours",
      "Wedding Shuttles Between Fallsview Hotels & Vineyards",
      "Toronto to Niagara Falls Full-Day Sightseeing Charters",
    ],
    whyChooseLocal: [
      {
        title: "Winery-Friendly Mini-Coaches",
        description:
          "Our 24–33 passenger minibuses access private vineyard courtyards where oversized 56-passenger coaches cannot turn.",
      },
      {
        title: "Niagara Parks Bus Staging Expertise",
        description:
          "Smooth drop-offs at Table Rock, Niagara City Cruises, and Fallsview hotel coach zones without parking headaches.",
      },
      {
        title: "Custom Wedding & Tasting Schedules",
        description:
          "Multi-winery itineraries and staggered late-night wedding reception hotel shuttles built to your exact timeline.",
      },
    ],
    localCopySections: [
      {
        heading: "Niagara Sightseeing & Wine Country Without the Parking Hassle",
        paragraphs: [
          "Niagara Falls and neighbouring Niagara-on-the-Lake attract millions of domestic and international travellers each year. Whether you are organizing a 150-guest estate winery wedding, a corporate conference at the Niagara Falls Convention Centre, or a private day excursion from Toronto, Coach Canada Tours keeps your group moving comfortably from tasting room to waterfall overlook.",
        ],
      },
    ],
    relatedRouteSlugs: ["toronto-to-niagara-falls"],
    faqs: [
      {
        question: "What size bus is best for a Niagara-on-the-Lake winery tour?",
        answer:
          "For groups of 10–14, our Executive Sprinter Van is ideal; for 15–32 guests, our 24–33 passenger mini-coach navigates winery driveways smoothly while keeping everyone together.",
      },
    ],
    geo: { lat: 43.0896, lng: -79.0849 },
  },
  {
    slug: "montreal-coach-hire",
    city: "Montreal",
    province: "Quebec",
    provinceCode: "QC",
    navLabel: "Montreal",
    metaTitle: "Montreal Coach Hire & Charter Bus Rental (YUL, Bilingual) | Coach Canada Tours",
    metaDescription:
      "Bilingual English & French charter bus rentals in Montreal. Serving Montréal-Trudeau (YUL), Palais des congrès, Old Montreal, Mont-Tremblant & Quebec City tours.",
    targetKeywords: [
      "Montreal coach hire",
      "charter bus rental Montreal",
      "YUL airport group shuttle",
      "bilingual charter bus Montreal",
    ],
    heroHeadline: "Montreal Coach Hire With Fluently Bilingual Drivers",
    heroSubheadline:
      "CTQ-licensed luxury motorcoaches and minibuses serving Montréal-Trudeau (YUL), Palais des congrès de Montréal, Old Montreal, Mont-Tremblant, and Quebec City.",
    image: "/images/dest-quebec.jpg",
    airportCodes: ["YUL (Montréal-Trudeau)"],
    bilingualAvailable: true,
    startingRateCad: "From $150 CAD / hr",
    localLandmarks: [
      "Montréal-Pierre Elliott Trudeau International Airport (YUL)",
      "Palais des congrès de Montréal",
      "Old Montreal (Vieux-Montréal) & Old Port",
      "Bell Centre & Olympic Park",
      "Mount Royal Park, McGill University & Concordia",
      "Circuit Gilles-Villeneuve (F1 Canadian Grand Prix)",
    ],
    popularTripsFromCity: [
      "Montreal to Quebec City Full-Day & Multi-Day Tours",
      "Montreal to Mont-Tremblant Ski & Corporate Retreats",
      "Montreal to Ottawa & Toronto Intercity Charters",
      "YUL Airport to Downtown Montreal Hotel Transfers",
    ],
    whyChooseLocal: [
      {
        title: "100% Bilingual Service (EN / FR)",
        description:
          "Every Montreal charter features bilingual English/French drivers and dispatch support for seamless local and international hospitality.",
      },
      {
        title: "YUL & Palais des congrès Specialists",
        description:
          "Proven expertise handling international summit arrivals at YUL and high-volume shuttles for conferences and Formula 1 Grand Prix weekends.",
      },
      {
        title: "Quebec Winter-Grade Fleet",
        description:
          "Fully compliant with Quebec's mandatory winter tire law (Dec 1 – Mar 15) and engineered for Laurentian mountain climbs.",
      },
    ],
    localCopySections: [
      {
        heading: "Premier Bilingual Motorcoach Service in Greater Montreal",
        paragraphs: [
          "As North America's top host city for international association events, Montreal demands polished, bilingual group transportation. Coach Canada Tours operates Commission des transports du Québec (CTQ)-certified luxury coaches across the Island of Montreal, Laval, South Shore, and the Laurentians.",
          "From airport meet-and-greet transfers at Montréal-Trudeau (YUL) to evening dining transfers in Old Montreal and corporate ski trips to Mont-Tremblant, our drivers combine local street mastery with warm Quebec hospitality.",
        ],
      },
    ],
    relatedRouteSlugs: ["toronto-to-montreal", "montreal-to-quebec-city", "ottawa-to-montreal"],
    faqs: [
      {
        question: "Do all Montreal charter buses include bilingual French and English drivers?",
        answer:
          "Yes. Our Montreal and Quebec City fleet is staffed by fluently bilingual French/English professional motorcoach operators.",
      },
      {
        question: "Can we book a charter bus during the Montreal F1 Grand Prix or Osheaga?",
        answer:
          "Yes, though major Montreal festival weekends sell out months ahead. We recommend reserving your coaches 4 to 6 months prior to the Canadian Grand Prix.",
      },
    ],
    geo: { lat: 45.5017, lng: -73.5673 },
  },
  {
    slug: "quebec-city-coach-hire",
    city: "Quebec City",
    province: "Quebec",
    provinceCode: "QC",
    navLabel: "Quebec City",
    metaTitle: "Quebec City Charter Bus & Bilingual Coach Hire | Coach Canada Tours",
    metaDescription:
      "Private charter bus rentals in Quebec City for Old Quebec tours, cruise terminal transfers, school trips, Mont-Sainte-Anne & Charlevoix excursions.",
    targetKeywords: [
      "Quebec City coach hire",
      "Quebec City charter bus rental",
      "Old Quebec sightseeing bus",
      "Quebec cruise terminal group transfer",
    ],
    heroHeadline: "Quebec City Bilingual Charter Bus & Touring Coach Hire",
    heroSubheadline:
      "Explore UNESCO-listed Old Quebec, Montmorency Falls, Île d'Orléans, and Charlevoix with CTQ-certified motorcoaches and bilingual touring drivers.",
    image: "/images/dest-quebec.jpg",
    airportCodes: ["YQB (Québec City Jean Lesage)"],
    bilingualAvailable: true,
    startingRateCad: "From $145 CAD / hr",
    localLandmarks: [
      "Old Quebec (Vieux-Québec) & Château Frontenac",
      "Port of Québec Cruise Terminal",
      "Québec City Convention Centre",
      "Plains of Abraham & Montmorency Falls",
      "Île d'Orléans & Mont-Sainte-Anne",
    ],
    popularTripsFromCity: [
      "Quebec City Cruise Ship Shore Excursions",
      "School Immersion & History Trips to Old Quebec",
      "Quebec City to Montreal & Charlevoix Whale-Watching Tours",
    ],
    whyChooseLocal: [
      {
        title: "Old Quebec Access Compliance",
        description:
          "Drivers trained on Ville de Québec's strict historic-district motorcoach drop-off zones and staging permits.",
      },
      {
        title: "Cruise Terminal & YQB Transfers",
        description:
          "Coordinated autumn foliage cruise turnarounds directly from Port of Québec to YQB airport or Montreal.",
      },
      {
        title: "Winter Carnival & Ski Ready",
        description:
          "Equipped for Carnaval de Québec, Hôtel de Glace, Mont-Sainte-Anne, and Le Massif de Charlevoix.",
      },
    ],
    localCopySections: [
      {
        heading: "Historic Charm Meets Modern Motorcoach Comfort",
        paragraphs: [
          "Navigating the steep historic streets surrounding Old Quebec and Château Frontenac takes deep local experience. Our Quebec City drivers handle municipal bus permits, cruise terminal staging, and scenic day trips out to Montmorency Falls, Sainte-Anne-de-Beaupré, and Charlevoix effortlessly.",
        ],
      },
    ],
    relatedRouteSlugs: ["montreal-to-quebec-city"],
    faqs: [
      {
        question: "Do you handle St. Lawrence cruise ship transfers at Port of Québec?",
        answer:
          "Yes. We provide direct charter coach transfers between the Port of Québec cruise terminal, Château Frontenac hotels, YQB airport, and Montreal.",
      },
    ],
    geo: { lat: 46.8139, lng: -71.208 },
  },
  {
    slug: "vancouver-bus-rental",
    city: "Vancouver",
    province: "British Columbia",
    provinceCode: "BC",
    navLabel: "Vancouver",
    metaTitle: "Vancouver Charter Bus Rental (YVR, Cruise Terminal, Whistler) | Coach Canada Tours",
    metaDescription:
      "Luxury charter bus & minibus rentals in Vancouver, BC. Serving YVR Airport, Canada Place cruise ship transfers, Vancouver Convention Centre & Whistler shuttles.",
    targetKeywords: [
      "Vancouver bus rental",
      "Vancouver charter bus",
      "YVR airport charter bus",
      "Canada Place cruise terminal bus transfer",
    ],
    heroHeadline: "Vancouver Charter Bus Rentals for YVR, Cruise Terminals & Whistler",
    heroSubheadline:
      "BC Passenger Transportation Board-licensed motorcoaches and minibuses serving Metro Vancouver, YVR Airport, Canada Place cruise piers, Victoria, and the Sea-to-Sky corridor.",
    image: "/images/hero-motorcoach.jpg",
    airportCodes: ["YVR (Vancouver International)", "YXX (Abbotsford)"],
    bilingualAvailable: true,
    startingRateCad: "From $160 CAD / hr",
    localLandmarks: [
      "Vancouver International Airport (YVR)",
      "Canada Place Cruise Ship Terminal & Vancouver Convention Centre",
      "Stanley Park, Capilano Suspension Bridge & Grouse Mountain",
      "BC Place & Rogers Arena",
      "UBC, Simon Fraser University & Burnaby Film Studios",
    ],
    popularTripsFromCity: [
      "Vancouver to Whistler Sea-to-Sky Private Shuttles",
      "YVR Airport to Canada Place Cruise Ship Transfers",
      "Vancouver to Victoria & Butchart Gardens via BC Ferries",
      "Okanagan Winery & Multi-Day Rocky Mountain Tours",
    ],
    whyChooseLocal: [
      {
        title: "Canada Place Cruise Transfer Pros",
        description:
          "Seamless luggage-heavy group transfers linking Alaska cruise ships at Canada Place with YVR Airport and downtown hotels.",
      },
      {
        title: "Sea-to-Sky Highway Specialists",
        description:
          "Experienced mountain drivers and winter-tire compliant coaches for daily runs to Squamish and Whistler Blackcomb.",
      },
      {
        title: "Film Crew & Corporate Fleet",
        description:
          "Trusted by Vancouver's film production industry and downtown tech summits for punctual multi-vehicle shuttles.",
      },
    ],
    localCopySections: [
      {
        heading: "Metro Vancouver's Complete Group Charter Hub",
        paragraphs: [
          "From summer Alaska cruise turnarounds at Canada Place to winter ski groups flying into YVR bound for Whistler Blackcomb, Vancouver demands versatile, reliable coach logistics. Coach Canada Tours maintains a full BC-licensed fleet ranging from 14-passenger executive Sprinters to 56-passenger Prevost touring coaches.",
          "Planning an excursion to Vancouver Island? Our coordinators handle BC Ferries commercial coach reservations so your group can enjoy Victoria's Inner Harbour and Butchart Gardens without a single logistical snag.",
        ],
      },
    ],
    relatedRouteSlugs: ["vancouver-to-whistler"],
    faqs: [
      {
        question: "Can a Vancouver charter bus pick up our cruise group right at Canada Place?",
        answer:
          "Yes. Our BC-licensed carriers hold commercial coach access at Canada Place Cruise Terminal, loading your luggage directly under the bus for YVR Airport or downtown hotel drop-offs.",
      },
      {
        question: "How long is the charter bus ride from YVR Airport to Whistler?",
        answer:
          "Expect approximately 2 hours 15 minutes to 2 hours 45 minutes along the scenic Sea-to-Sky Highway (Highway 99), depending on seasonal traffic and weather.",
      },
    ],
    geo: { lat: 49.2827, lng: -123.1207 },
  },
  {
    slug: "whistler-group-shuttle",
    city: "Whistler",
    province: "British Columbia",
    provinceCode: "BC",
    navLabel: "Whistler",
    metaTitle: "Whistler Group Shuttle & Charter Bus Rental | Coach Canada Tours",
    metaDescription:
      "Private charter buses, minibuses & AWD Sprinters in Whistler, BC. Direct YVR transfers, corporate ski retreats, wedding shuttles & Sea-to-Sky sightseeing.",
    targetKeywords: [
      "Whistler group shuttle",
      "Whistler charter bus rental",
      "YVR to Whistler private bus",
      "Whistler wedding shuttle",
    ],
    heroHeadline: "Whistler Private Group Shuttles & Mountain Resort Charters",
    heroSubheadline:
      "Winter-certified motorcoaches, luxury minibuses, and AWD executive Sprinters connecting Whistler Village, Creekside, and YVR Airport year-round.",
    image: "/images/hero-motorcoach.jpg",
    airportCodes: ["YVR (Vancouver International)"],
    bilingualAvailable: false,
    startingRateCad: "From $1,150 CAD / transfer",
    localLandmarks: [
      "Whistler Village & Whistler Conference Centre",
      "Whistler Blackcomb Gondola & Creekside",
      "Fairmont Chateau Whistler & Four Seasons Resort",
      "Audain Art Museum & Squamish Lil'wat Cultural Centre",
      "Sea to Sky Gondola (Squamish en route)",
    ],
    popularTripsFromCity: [
      "Direct YVR Airport to Whistler Village Private Transfers",
      "Whistler Wedding Shuttles & Resort Loops",
      "Corporate Ski Retreats & Summer Golf / Mountain Bike Charters",
    ],
    whyChooseLocal: [
      {
        title: "Highway 99 Winter Certified",
        description:
          "Full BC winter-tire compliance (Oct 1 – Apr 30) plus commercial snow chains and veteran mountain drivers.",
      },
      {
        title: "Skis, Snowboards & Bike Storage",
        description:
          "Oversized underfloor bays handle winter ski gear and summer Whistler Bike Park equipment cleanly.",
      },
      {
        title: "Direct Village Hotel Drop-Offs",
        description:
          "Authorized staging at Whistler Gateway Loop, Fairmont Chateau Whistler, and Creekside chalets.",
      },
    ],
    localCopySections: [
      {
        heading: "Safe, Scenic Sea-to-Sky Transfers All Four Seasons",
        paragraphs: [
          "Whether you are flying into Vancouver for a 100-person corporate ski retreat at the Whistler Conference Centre or hosting a summer mountain wedding, our private Whistler shuttles deliver door-to-door comfort with room for every pair of skis, golf bag, and suitcase.",
        ],
      },
    ],
    relatedRouteSlugs: ["vancouver-to-whistler"],
    faqs: [
      {
        question: "Are winter tires mandatory on buses travelling to Whistler?",
        answer:
          "Yes. Between October 1 and April 30, British Columbia law mandates winter tires and commercial chain equipment on Highway 99—every coach in our Whistler fleet exceeds provincial standards.",
      },
    ],
    geo: { lat: 50.1163, lng: -122.9574 },
  },
  {
    slug: "victoria-charter-bus",
    city: "Victoria",
    province: "British Columbia",
    provinceCode: "BC",
    navLabel: "Victoria",
    metaTitle: "Victoria Charter Bus Rental & Vancouver Island Coach Hire | Coach Canada Tours",
    metaDescription:
      "Private charter bus rentals in Victoria, BC for Butchart Gardens, Ogden Point cruise terminal, Victoria Conference Centre, Cowichan wineries & UVic trips.",
    targetKeywords: [
      "Victoria charter bus rental",
      "Vancouver Island coach hire",
      "Butchart Gardens group bus",
      "Victoria wedding shuttle bus",
    ],
    heroHeadline: "Victoria & Vancouver Island Private Charter Bus Rentals",
    heroSubheadline:
      "Reliable touring motorcoaches and minibuses serving Victoria's Inner Harbour, Victoria Conference Centre, Butchart Gardens, Cowichan Valley wineries, and YYJ Airport.",
    image: "/images/fleet-minibus.jpg",
    airportCodes: ["YYJ (Victoria International)", "Swartz Bay Ferry Terminal"],
    bilingualAvailable: false,
    startingRateCad: "From $150 CAD / hr",
    localLandmarks: [
      "Victoria Conference Centre & Fairmont Empress",
      "The Butchart Gardens",
      "Ogden Point Cruise Ship Terminal",
      "BC Legislature & Royal BC Museum",
      "Cowichan Valley Wineries & Tofino / Nanaimo Corridors",
    ],
    popularTripsFromCity: [
      "Inner Harbour to The Butchart Gardens Group Tours",
      "Cowichan Valley & Saanich Peninsula Winery Weddings",
      "Victoria to Vancouver via BC Ferries",
    ],
    whyChooseLocal: [
      {
        title: "Cruise & Ferry Synchronized",
        description:
          "Timed transfers matching Ogden Point cruise ship schedules and Swartz Bay BC Ferries sailings.",
      },
      {
        title: "Island Winery & Garden Experts",
        description:
          "Agile mini-coaches tailored for Saanich Peninsula and Cowichan Valley vineyard roads.",
      },
      {
        title: "Accessible Senior Touring Fleet",
        description:
          "Wheelchair-accessible coaches available for multi-generational tours and retirement communities.",
      },
    ],
    localCopySections: [
      {
        heading: "Explore British Columbia's Capital & Vancouver Island Together",
        paragraphs: [
          "From floral excursions at The Butchart Gardens to corporate retreats at the Victoria Conference Centre and multi-day Vancouver Island loops up to Parksville and Tofino, our Victoria fleet pairs scenic touring comfort with punctual island scheduling.",
        ],
      },
    ],
    relatedRouteSlugs: ["vancouver-to-whistler"],
    faqs: [
      {
        question: "Can we book a Victoria bus just for a Swartz Bay ferry transfer?",
        answer:
          "Yes! We provide dedicated charter transfers between Swartz Bay Ferry Terminal, YYJ Airport, downtown Victoria hotels, and Butchart Gardens.",
      },
    ],
    geo: { lat: 48.4284, lng: -123.3656 },
  },
  {
    slug: "calgary-charter-bus",
    city: "Calgary",
    province: "Alberta",
    provinceCode: "AB",
    navLabel: "Calgary",
    metaTitle: "Calgary Charter Bus Rental (YYC, Banff & Jasper Day Trips) | Coach Canada Tours",
    metaDescription:
      "Private charter bus rentals in Calgary, AB. Direct YYC airport transfers, Banff & Lake Louise day trips, BMO Centre conferences & Calgary Stampede group shuttles.",
    targetKeywords: [
      "Calgary charter bus",
      "Calgary coach bus rental",
      "YYC airport to Banff private bus",
      "Calgary Stampede group shuttle",
    ],
    heroHeadline: "Calgary Charter Bus Rentals for YYC, Stampede & Rocky Mountain Trips",
    heroSubheadline:
      "Alberta NSC-certified luxury coaches and minibuses serving Calgary International Airport (YYC), BMO Centre, downtown corporate towers, Banff, Lake Louise, and Jasper.",
    image: "/images/hero-motorcoach.jpg",
    airportCodes: ["YYC (Calgary International)"],
    bilingualAvailable: false,
    startingRateCad: "From $155 CAD / hr",
    localLandmarks: [
      "Calgary International Airport (YYC)",
      "BMO Centre at Stampede Park",
      "TELUS Convention Centre & Downtown Stephen Avenue",
      "Scotiabank Saddledome & WinSport Canada Olympic Park",
      "Heritage Park & Calgary Zoo",
    ],
    popularTripsFromCity: [
      "Calgary (YYC) to Banff & Lake Louise Private Bus Hire",
      "Calgary to Jasper National Park via Icefields Parkway",
      "Calgary Stampede Corporate Hospitality Shuttles",
      "Calgary to Edmonton QEII Highway Sports & Corporate Charters",
    ],
    whyChooseLocal: [
      {
        title: "Gateway to Banff & Jasper",
        description:
          "Parks Canada-permitted touring coaches for effortless day trips and multi-day Canadian Rockies itineraries directly from YYC.",
      },
      {
        title: "BMO Centre & Stampede Fleet Power",
        description:
          "High-capacity executive coach deployments for major energy conferences and Calgary Stampede corporate events.",
      },
      {
        title: "Four-Season Mountain Readiness",
        description:
          "Winterized HVAC, snow tires, and seasoned foothills/mountain drivers ready for Chinook thaws or January blizzards.",
      },
    ],
    localCopySections: [
      {
        heading: "Calgary's Premier Corporate & Rocky Mountain Motorcoach Hub",
        paragraphs: [
          "Calgary sits just 90 minutes from the majestic peaks of Banff National Park while hosting some of Western Canada's largest corporate gatherings at the newly expanded BMO Centre and TELUS Convention Centre.",
          "Coach Canada Tours bridges city efficiency with mountain touring luxury—whether you need flight-tracked airport pickups at Calgary International Airport (YYC), multi-coach Stampede shuttles, or a private 56-passenger coach along the Icefields Parkway to Jasper.",
        ],
      },
    ],
    relatedRouteSlugs: ["calgary-to-banff"],
    faqs: [
      {
        question: "Do your Calgary-to-Banff charter buses include Parks Canada commercial permits?",
        answer:
          "Yes. Our Alberta touring carriers maintain valid Parks Canada commercial business licences, and we guide your group on Park Pass requirements for Banff, Lake Louise, and Jasper.",
      },
      {
        question: "How far ahead should we reserve buses for Calgary Stampede?",
        answer:
          "Calgary Stampede (July) is Alberta's busiest charter week of the year. We advise booking 4 to 6 months in advance to guarantee executive fleet availability.",
      },
    ],
    geo: { lat: 51.0447, lng: -114.0719 },
  },
  {
    slug: "banff-charter-bus",
    city: "Banff",
    province: "Alberta",
    provinceCode: "AB",
    navLabel: "Banff",
    metaTitle: "Banff, Lake Louise & Canmore Charter Bus Rental | Coach Canada Tours",
    metaDescription:
      "Private Banff & Lake Louise charter buses, wedding shuttles & ski group transfers. Moraine Lake access logistics, Fairmont hotel loops & YYC airport coaches.",
    targetKeywords: [
      "Banff charter bus",
      "Lake Louise group bus rental",
      "Banff wedding shuttle bus",
      "Banff ski team charter bus",
    ],
    heroHeadline: "Banff, Canmore & Lake Louise Private Charter Bus Rentals",
    heroSubheadline:
      "Licensed Rocky Mountain touring coaches and wedding shuttles connecting Banff Ave, Fairmont Banff Springs, Lake Louise, Sunshine Village, and Calgary Airport (YYC).",
    image: "/images/hero-motorcoach.jpg",
    airportCodes: ["YYC (Calgary International)"],
    bilingualAvailable: false,
    startingRateCad: "From $1,250 CAD / day",
    localLandmarks: [
      "Fairmont Banff Springs & Banff Centre for Arts and Creativity",
      "Lake Louise Shoreline & Fairmont Chateau Lake Louise",
      "Banff Gondola (Sulphur Mountain) & Bow Falls",
      "Banff Sunshine Village & Lake Louise Ski Resort",
      "Canmore Nordic Centre & Icefields Parkway",
    ],
    popularTripsFromCity: [
      "Banff & Lake Louise Sightseeing Loops",
      "Banff Mountain Wedding Guest Shuttles (Canmore to Banff)",
      "Ski Group Transfers to Sunshine Village & Lake Louise Ski Resort",
    ],
    whyChooseLocal: [
      {
        title: "Parks Canada Commercial Compliance",
        description:
          "Experienced with Lake Louise coach drop-off reservations, Banff town bus staging, and commercial park guidelines.",
      },
      {
        title: "Mountain Wedding Logistics",
        description:
          "Effortless hotel-to-venue shuttles connecting Canmore lodges with iconic Banff ceremony sites.",
      },
      {
        title: "Ski & Glacier Ready",
        description:
          "Underfloor gear bays for winter ski clubs and summer hiking groups travelling between Banff and Jasper.",
      },
    ],
    localCopySections: [
      {
        heading: "Stress-Free Group Travel Inside Banff National Park",
        paragraphs: [
          "Parking at Lake Louise, Banff Gondola, and downtown Banff reaches capacity early every morning in summer and winter. Chartering a private motorcoach or mini-coach lets your group step off right at designated commercial drop-off zones while enjoying unobstructed panoramic views of the Bow Valley.",
        ],
      },
    ],
    relatedRouteSlugs: ["calgary-to-banff"],
    faqs: [
      {
        question: "Can charter buses access Lake Louise and Moraine Lake?",
        answer:
          "Commercial charter coaches access Lake Louise via designated coach staging zones. Because Moraine Lake road is restricted to Parks Canada shuttles and select commercial permits, our team helps coordinate compliant Moraine Lake shuttle connections alongside your private Lake Louise itinerary.",
      },
    ],
    geo: { lat: 51.1784, lng: -115.5708 },
  },
  {
    slug: "edmonton-charter-bus",
    city: "Edmonton",
    province: "Alberta",
    provinceCode: "AB",
    navLabel: "Edmonton",
    metaTitle: "Edmonton Charter Bus Rental (YEG, Jasper, Sports & Corporate) | Coach Canada Tours",
    metaDescription:
      "Private charter bus rentals in Edmonton, AB. Serving YEG Airport, Edmonton Convention Centre, Rogers Place, Jasper National Park tours & workforce shuttles.",
    targetKeywords: [
      "Edmonton charter bus",
      "Edmonton coach rental",
      "Edmonton to Jasper charter bus",
      "YEG airport group shuttle",
    ],
    heroHeadline: "Edmonton Charter Bus Rentals for Corporate, Sports & Jasper Tours",
    heroSubheadline:
      "Winter-hardened 56-passenger coaches, minibuses, and crew shuttles serving Edmonton, YEG Airport, Rogers Place, University of Alberta, and Jasper National Park.",
    image: "/images/fleet-executive-interior.jpg",
    airportCodes: ["YEG (Edmonton International)"],
    bilingualAvailable: false,
    startingRateCad: "From $150 CAD / hr",
    localLandmarks: [
      "Edmonton International Airport (YEG)",
      "Edmonton Convention Centre & ICE District / Rogers Place",
      "West Edmonton Mall & Fort Edmonton Park",
      "University of Alberta & Commonwealth Stadium",
      "Alberta Legislature Building",
    ],
    popularTripsFromCity: [
      "Edmonton to Jasper National Park Sightseeing Charters",
      "Edmonton to Calgary QEII Sports & Corporate Transfers",
      "Industrial & Energy Workforce Shuttles Across Northern Alberta",
    ],
    whyChooseLocal: [
      {
        title: "Sub-Zero Canadian Winter Reliability",
        description:
          "Block-heated, dual-zone climate-controlled motorcoaches engineered to start and run comfortably even in -35°C Alberta cold snaps.",
      },
      {
        title: "Hockey & University Athletics",
        description:
          "Roomy underfloor gear storage for Alberta minor hockey, junior leagues, and U of A varsity road trips.",
      },
      {
        title: "Direct Gateway to Jasper",
        description:
          "Comfortable 4-hour highway coach charters west along Highway 16 straight into Jasper National Park.",
      },
    ],
    localCopySections: [
      {
        heading: "Dependable Northern Alberta Group & Workforce Mobility",
        paragraphs: [
          "From downtown conferences in Edmonton's ICE District to tournament weekends down Highway 2 to Red Deer and Calgary, our Edmonton charter fleet delivers proven Alberta reliability in every season.",
        ],
      },
    ],
    relatedRouteSlugs: ["calgary-to-banff"],
    faqs: [
      {
        question: "How long is the charter bus ride from Edmonton to Jasper?",
        answer:
          "The scenic drive west along Yellowhead Highway (Highway 16) from downtown Edmonton to Jasper takes approximately 4 hours (365 km), with optional rest stops in Edson or Hinton.",
      },
    ],
    geo: { lat: 53.5461, lng: -113.4938 },
  },
];

export const PROVINCE_ORDER: LocationHub["province"][] = [
  "Ontario",
  "Quebec",
  "British Columbia",
  "Alberta",
];

export function getLocationBySlug(slug: string): LocationHub | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
