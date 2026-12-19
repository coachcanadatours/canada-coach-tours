export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  navGroup: boolean;
  metaTitle: string;
  metaDescription: string;
  targetKeywords: string[];
  heroHeadline: string;
  heroSubheadline: string;
  image: string;
  startingRateCad: string;
  highlights: { title: string; description: string }[];
  canadianVenues: string[];
  recommendedFleetSlugs: string[];
  relatedLocationSlugs: string[];
  relatedRouteSlugs: string[];
  bodySections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "corporate-events-conferences",
    name: "Corporate Events & Conferences",
    shortName: "Corporate & Conferences",
    navGroup: true,
    metaTitle: "Corporate Charter Bus & Conference Shuttles Canada | Coach Canada Tours",
    metaDescription:
      "Reliable corporate event transportation and multi-bus conference shuttles across Toronto, Montreal, Vancouver, Calgary & Ottawa. Bilingual drivers, Wi-Fi, CAD quotes.",
    targetKeywords: [
      "corporate charter bus Canada",
      "conference shuttle bus Toronto",
      "Montreal corporate coach rental",
      "executive bus charter Canada",
    ],
    heroHeadline: "Seamless Corporate Event & Conference Shuttles Across Canada",
    heroSubheadline:
      "Move 14 to 5,000+ delegates on schedule between hotels, airports, and Canada's premier convention centres with dedicated dispatchers, executive coaches, and transparent CAD billing.",
    image: "/images/fleet-executive-interior.jpg",
    startingRateCad: "From $145 CAD / hr",
    highlights: [
      {
        title: "Convention Centre Specialists",
        description:
          "Experienced staging at Metro Toronto Convention Centre, Palais des congrès de Montréal, Vancouver Convention Centre, and BMO Centre Calgary.",
      },
      {
        title: "On-Site Dispatch & Live GPS",
        description:
          "Optional on-site shuttle coordinators and live vehicle tracking ensure continuous loop headways during peak keynote starts and galas.",
      },
      {
        title: "Boardroom-Ready Cabin Amenities",
        description:
          "High-speed Canadian LTE Wi-Fi, 110V/USB-C outlets at every seat, PA systems, and optional branded headrest covers or exterior signage.",
      },
      {
        title: "Consolidated Corporate Invoicing",
        description:
          "Single-invoice CAD billing with HST/GST breakdown, COI certificates ($10M liability), and dedicated account management.",
      },
    ],
    canadianVenues: [
      "Metro Toronto Convention Centre (MTCC)",
      "Enercare Centre — Exhibition Place, Toronto",
      "Palais des congrès de Montréal",
      "Vancouver Convention Centre (East & West)",
      "Rogers Centre Ottawa (Shaw Centre)",
      "BMO Centre at Stampede Park, Calgary",
      "Edmonton Convention Centre",
      "Québec City Convention Centre",
    ],
    recommendedFleetSlugs: [
      "executive-coach-46-55",
      "56-passenger-luxury-motorcoach",
      "14-passenger-executive-sprinter-van",
    ],
    relatedLocationSlugs: [
      "toronto-charter-bus",
      "montreal-coach-hire",
      "vancouver-bus-rental",
      "calgary-charter-bus",
    ],
    relatedRouteSlugs: ["toronto-to-niagara-falls", "toronto-to-montreal", "calgary-to-banff"],
    bodySections: [
      {
        heading: "Precision Delegate Logistics for Major Canadian Conventions",
        paragraphs: [
          "Managing group mobility for a multi-day conference in downtown Toronto, Montreal, or Vancouver leaves zero margin for error. Coach Canada Tours assigns a dedicated corporate logistics coordinator to map staging zones, bus bay permits, hotel pickup windows, and contingency traffic routing weeks before your first delegate lands.",
          "Whether you are running 10-minute hotel-to-venue shuttle loops to the Metro Toronto Convention Centre or transferring VIP speakers between Montréal-Trudeau (YUL) and the Palais des congrès de Montréal with fluently bilingual chauffeurs, our fleet keeps your agenda effortless.",
        ],
      },
      {
        heading: "Executive Retreats, Offsites & Client Hospitality",
        paragraphs: [
          "Beyond convention centres, corporate teams across Canada rely on our 46–55 passenger executive coaches and 14-passenger Mercedes Sprinter vans for offsites in Niagara-on-the-Lake, Muskoka, Mont-Tremblant, Whistler, and Banff. Travellers stay productive en route with reliable Wi-Fi, power outlets, and private cabin environments.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you coordinate multi-bus shuttle loops for 500+ conference delegates?",
        answer:
          "Yes. We routinely deploy fleets of 5 to 30+ motorcoaches and minibuses with on-site uniform coordinators at major Canadian convention centres to maintain 10- to 15-minute departure intervals.",
      },
      {
        question: "Do you provide Certificates of Insurance (COI) naming our venue or company?",
        answer:
          "Yes. We issue customized Certificates of Insurance ($10M CAD commercial liability) naming your organization and venue upon booking confirmation.",
      },
    ],
  },
  {
    slug: "airport-group-transfers",
    name: "Airport Group Transfers",
    shortName: "Airport Transfers",
    navGroup: true,
    metaTitle: "Airport Group Transfers Canada (YYZ, YUL, YVR, YYC, YOW) | Coach Canada Tours",
    metaDescription:
      "Private charter bus and minibus airport transfers at Toronto Pearson (YYZ), Montreal (YUL), Vancouver (YVR), Calgary (YYC) & Ottawa (YOW). Real-time flight tracking.",
    targetKeywords: [
      "airport group transfer Canada",
      "Toronto Pearson YYZ charter bus",
      "YUL airport coach shuttle",
      "YVR group transfer bus",
    ],
    heroHeadline: "Stress-Free Group Airport Transfers Across Canada's Major Hubs",
    heroSubheadline:
      "Direct, flight-tracked charter buses, mini-coaches, and executive Sprinters serving Toronto Pearson (YYZ), Billy Bishop (YTZ), Montreal (YUL), Vancouver (YVR), Calgary (YYC), and Ottawa (YOW).",
    image: "/images/fleet-sprinter.jpg",
    startingRateCad: "From $425 CAD / transfer",
    highlights: [
      {
        title: "Real-Time Flight Monitoring",
        description:
          "Our 24/7 dispatch monitors Air Canada, WestJet, Porter, and international arrivals so delayed flights never leave your group stranded.",
      },
      {
        title: "Authorized Commercial Curb Permits",
        description:
          "Pre-authorized commercial bus bay access at GTAA (YYZ), ADM (YUL), YVR, and YYC ensures smooth curbside loading.",
      },
      {
        title: "Generous Luggage & Gear Capacity",
        description:
          "Underfloor pass-through bays easily swallow international luggage, ski tubes, golf bags, and trade-show cases.",
      },
      {
        title: "Meet-and-Greet Terminal Escorts",
        description:
          "Optional uniformed greeters meet your group inside arrivals with custom signage and escort travellers straight to the coach.",
      },
    ],
    canadianVenues: [
      "Toronto Pearson International Airport (YYZ) — Terminals 1 & 3",
      "Billy Bishop Toronto City Airport (YTZ) — Ferry Terminal Staging",
      "Montréal-Pierre Elliott Trudeau International Airport (YUL)",
      "Vancouver International Airport (YVR) & Canada Place Cruise Terminal",
      "Calgary International Airport (YYC)",
      "Ottawa Macdonald-Cartier International Airport (YOW)",
      "Edmonton International Airport (YEG)",
      "Québec City Jean Lesage International Airport (YQB)",
    ],
    recommendedFleetSlugs: [
      "56-passenger-luxury-motorcoach",
      "minibus-mini-coach-24-33",
      "14-passenger-executive-sprinter-van",
    ],
    relatedLocationSlugs: [
      "toronto-charter-bus",
      "montreal-coach-hire",
      "vancouver-bus-rental",
      "calgary-charter-bus",
    ],
    relatedRouteSlugs: ["calgary-to-banff", "vancouver-to-whistler", "toronto-to-niagara-falls"],
    bodySections: [
      {
        heading: "Coordinated Arrivals for Corporate Delegations, Cruise Passengers & Tour Groups",
        paragraphs: [
          "Splitting a 40-person group across a dozen rideshares or airport taxis creates staggered arrivals, missing receipts, and lost luggage. A dedicated airport charter coach brings your entire group together from the moment they clear CBSA customs.",
          "Our drivers know exact commercial bus compound rules at Toronto Pearson (YYZ), Montreal-Trudeau (YUL), Vancouver (YVR), and Calgary (YYC), minimizing wait times after long-haul flights.",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens if our incoming flight to YYZ, YUL, or YVR is delayed?",
        answer:
          "We track your flight number live. If your arrival shifts, our dispatch adjusts driver staging times automatically so your motorcoach is ready when your group clears customs.",
      },
      {
        question: "Can you transfer cruise passengers directly from YVR Airport to Canada Place?",
        answer:
          "Yes. We specialize in seamless YVR-to-Canada Place cruise ship terminal transfers as well as pre- and post-cruise Whistler and Victoria excursions.",
      },
    ],
  },
  {
    slug: "weddings-private-parties",
    name: "Weddings & Private Parties",
    shortName: "Weddings & Parties",
    navGroup: true,
    metaTitle: "Wedding Shuttle Bus Rental Canada | Niagara, Okanagan, GTA & BC",
    metaDescription:
      "Private wedding guest shuttle buses and luxury mini-coaches across Ontario, BC, Quebec & Alberta. Safe hotel-to-venue loops for wineries, estates & resorts.",
    targetKeywords: [
      "wedding shuttle bus Canada",
      "Niagara-on-the-Lake wedding bus rental",
      "Okanagan wedding shuttle",
      "private party bus charter Canada",
    ],
    heroHeadline: "Effortless Wedding Guest Shuttles & Private Celebration Charters",
    heroSubheadline:
      "Keep every wedding guest safe, comfortable, and right on time between hotels, ceremonies, and reception venues—from Niagara-on-the-Lake and Muskoka to the Okanagan Valley and Banff.",
    image: "/images/fleet-minibus.jpg",
    startingRateCad: "From $895 CAD / package",
    highlights: [
      {
        title: "Winery & Estate Specialists",
        description:
          "Compact 24–33 passenger mini-coaches navigate rural estate driveways in Niagara-on-the-Lake, Prince Edward County, and Okanagan wine country effortlessly.",
      },
      {
        title: "Flexible Late-Night Return Loops",
        description:
          "Schedule tiered departures (e.g., 10:30 PM, 11:30 PM, and 12:30 AM) so older family members and late-night dancers both get home smoothly.",
      },
      {
        title: "Immaculate Presentation",
        description:
          "Spotless modern vehicles, uniformed professional drivers, and optional wedding welcome signage in the front window.",
      },
      {
        title: "Zero Drinking-and-Driving Stress",
        description:
          "Let guests celebrate freely with licensed, insured professional chauffeurs handling rural highways and downtown parking.",
      },
    ],
    canadianVenues: [
      "Niagara-on-the-Lake Wineries & Estates (Peller, Two Sisters, Ravine)",
      "Prince Edward County Vineyards & Barns",
      "Okanagan Valley Wineries (Kelowna, Naramata Bench, Penticton)",
      "Muskoka Lakes & Collingwood / Blue Mountain Resorts",
      "Whistler & Sea-to-Sky Mountain Venues",
      "Banff Springs, Canmore & Lake Louise Resorts",
      "Old Montreal, Eastern Townships & Mont-Tremblant Estates",
      "Downtown Toronto, Ottawa & Vancouver Historic Venues",
    ],
    recommendedFleetSlugs: [
      "minibus-mini-coach-24-33",
      "14-passenger-executive-sprinter-van",
      "56-passenger-luxury-motorcoach",
    ],
    relatedLocationSlugs: [
      "niagara-falls-charter-bus",
      "toronto-charter-bus",
      "vancouver-bus-rental",
      "banff-charter-bus",
    ],
    relatedRouteSlugs: ["toronto-to-niagara-falls", "vancouver-to-whistler", "calgary-to-banff"],
    bodySections: [
      {
        heading: "Guest Shuttles Designed Around Your Wedding Timeline",
        paragraphs: [
          "Destination and winery weddings in regions like Niagara-on-the-Lake, Prince Edward County, the Okanagan Valley, and the Canadian Rockies often have limited taxis or rideshares late at night. Providing a private wedding shuttle guarantees your ceremony starts on time and every guest returns safely to their hotel block.",
          "Our wedding specialists work directly with your wedding planner to confirm hotel pickup zones, venue turning radiuses, and staggered return shuttles—giving you complete peace of mind on your big day.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far in advance should we book a wedding shuttle in Ontario or BC?",
        answer:
          "For peak Saturday weddings between May and October in Niagara-on-the-Lake, Muskoka, or BC wine country, book 6 to 9 months in advance to secure your preferred 24–33 passenger mini-coaches.",
      },
      {
        question: "Can the wedding shuttle make multiple hotel stops?",
        answer:
          "Yes. We build custom multi-hotel pickup routes and staggered late-evening drop-off loops tailored to your room blocks.",
      },
    ],
  },
  {
    slug: "school-trips-campus-shuttles",
    name: "School Trips & Campus Shuttles",
    shortName: "School & Campus Trips",
    navGroup: true,
    metaTitle: "School Field Trip Charter Bus & University Shuttles Canada | Coach Canada Tours",
    metaDescription:
      "Safety-first school trip charter buses and university campus shuttles across Canada. Vetted drivers, 3-point seat belts, clean CVOR/NSC records & Ottawa trip experts.",
    targetKeywords: [
      "school trip charter bus Canada",
      "Ottawa school board trip bus",
      "university campus shuttle Canada",
      "highway coach for school field trips",
    ],
    heroHeadline: "Safety-First School Field Trips & University Campus Shuttles",
    heroSubheadline:
      "Trusted by Canadian school boards, independent academies, and universities for overnight Ottawa and Quebec City trips, museum excursions, and recurring inter-campus shuttles.",
    image: "/images/dest-quebec.jpg",
    startingRateCad: "From $1,150 CAD / day",
    highlights: [
      {
        title: "Criminal Record & Vulnerable Sector Vetted Drivers",
        description:
          "Every school-charter operator holds clean commercial abstracts, Vulnerable Sector Screening checks, and defensive driving certifications.",
      },
      {
        title: "3-Point Seat Belts & Modern Safety Tech",
        description:
          "Late-model motorcoaches equipped with three-point lap-and-shoulder belts, Electronic Stability Control, and real-time GPS monitoring.",
      },
      {
        title: "Ottawa & Quebec City Educational Tour Pros",
        description:
          "Deep familiarity with Parliament Hill, Canadian Museum of History, Old Quebec City, and Ontario Science/ROM staging protocols.",
      },
      {
        title: "AODA / ACA Accessible Options",
        description:
          "Lift-equipped motorcoaches ensure students with mobility needs travel right alongside their classmates.",
      },
    ],
    canadianVenues: [
      "Parliament Hill & Canadian War Museum, Ottawa",
      "Old Québec & Plains of Abraham, Quebec City",
      "Royal Ontario Museum (ROM) & Ripley's Aquarium, Toronto",
      "Science World & Vancouver Aquarium, Vancouver",
      "Royal Tyrrell Museum, Drumheller & Banff Park Museum",
      "Major Canadian Universities (U of T, McGill, UBC, UOttawa, UCalgary)",
    ],
    recommendedFleetSlugs: [
      "56-passenger-luxury-motorcoach",
      "wheelchair-accessible-coaches",
      "minibus-mini-coach-24-33",
    ],
    relatedLocationSlugs: [
      "ottawa-coach-charter",
      "toronto-charter-bus",
      "quebec-city-coach-hire",
      "montreal-coach-hire",
    ],
    relatedRouteSlugs: ["toronto-to-montreal", "ottawa-to-montreal", "montreal-to-quebec-city"],
    bodySections: [
      {
        heading: "Exceeding Provincial School Board Safety Requirements",
        paragraphs: [
          "Parents, principals, and school board transportation coordinators demand verifiable safety credentials. Coach Canada Tours partners exclusively with top-tier Canadian carriers boasting Exemplary/Satisfactory CVOR (Ontario), NSC (federal/western), and CTQ (Quebec) safety ratings.",
          "Every vehicle undergoes documented pre-trip and post-trip mechanical inspections, and all drivers strictly adhere to Transport Canada Commercial Vehicle Drivers Hours of Service regulations.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do your school trip motorcoaches have seat belts?",
        answer:
          "Yes. All new-model highway motorcoaches we assign to school trips feature individual three-point lap-and-shoulder seat belts at every passenger seat.",
      },
      {
        question: "Are drivers vetted with Vulnerable Sector Checks for student travel?",
        answer:
          "Yes. Drivers assigned to K–12 school board and youth charters maintain current Vulnerable Sector Screening (VSS) clearances and spotless commercial driving records.",
      },
    ],
  },
  {
    slug: "sports-team-charters",
    name: "Sports Teams (Hockey, etc.)",
    shortName: "Sports Team Charters",
    navGroup: true,
    metaTitle: "Hockey & Sports Team Charter Bus Rental Canada | Coach Canada Tours",
    metaDescription:
      "Private motorcoach charters for Minor, AAA, OHL, WHL, QMJHL & university sports teams across Canada. Massive underfloor hockey bag storage, Wi-Fi & winter-ready coaches.",
    targetKeywords: [
      "hockey team charter bus Canada",
      "sports team bus rental Ontario",
      "OHL team motorcoach charter",
      "minor hockey tournament bus Canada",
    ],
    heroHeadline: "Built for Canadian Hockey & Collegiate Sports Teams",
    heroSubheadline:
      "Spacious 56-passenger motorcoaches with huge underfloor bays for 25+ hockey bags, goalie pads, and stick bags—plus Wi-Fi, video review screens, and winter-tested highway drivers.",
    image: "/images/hero-motorcoach.jpg",
    startingRateCad: "From $1,450 CAD / day",
    highlights: [
      {
        title: "Massive Underfloor Hockey Gear Bays",
        description:
          "Up to 470 cu. ft. of pass-through underfloor storage swallows team hockey bags, goalie kits, stick bags, water coolers, and medical trunks.",
      },
      {
        title: "Game-Film Monitors & Team Wi-Fi",
        description:
          "HDMI hookups to overhead HD monitors let coaches run game-film breakdowns while players rest or catch up on schoolwork on Wi-Fi.",
      },
      {
        title: "Winter Highway Tournament Experts",
        description:
          "Seasoned winter drivers experienced on Highway 401, Highway 400, Autoroute 20, QEII, and mountain passes during peak hockey season.",
      },
      {
        title: "Multi-Game Weekend Standby",
        description:
          "Dedicated driver stays with your team all tournament weekend for hotel-to-arena transfers, team dinners, and post-game departures.",
      },
    ],
    canadianVenues: [
      "OHL, QMJHL, WHL & Junior A Arenas Coast to Coast",
      "U SPORTS & CCAA University Athletics Complexes",
      "Scotiabank Pond & Canlan Sports Arenas (GTA)",
      "Bell Sensplex & Richcraft Sensplex (Ottawa)",
      "Complexe sportif CN (Brossard / Greater Montreal)",
      "WinSport Markin MacPhail Centre (Calgary) & Langley Events Centre (BC)",
    ],
    recommendedFleetSlugs: [
      "56-passenger-luxury-motorcoach",
      "executive-coach-46-55",
      "minibus-mini-coach-24-33",
    ],
    relatedLocationSlugs: [
      "toronto-charter-bus",
      "ottawa-coach-charter",
      "montreal-coach-hire",
      "calgary-charter-bus",
    ],
    relatedRouteSlugs: ["toronto-to-montreal", "ottawa-to-montreal", "calgary-to-banff"],
    bodySections: [
      {
        heading: "Why Canadian Hockey, Lacrosse, Soccer & Basketball Teams Ride Together",
        paragraphs: [
          "From U15 AAA tournaments in Ottawa to Junior A road swings across Alberta and Quebec, keeping players, coaches, and trainers together builds team chemistry and removes winter highway fatigue from parent volunteers.",
          "Our 56-passenger coaches eliminate airline oversized-baggage fees, security delays, and rental-van caravans—dropping your squad directly at the arena players' entrance.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will all our hockey bags and stick bags fit underneath a 56-passenger bus?",
        answer:
          "Yes. Our 56-passenger motorcoaches feature three huge pass-through underfloor luggage bays that comfortably hold 25+ full hockey bags, two goalie sets, stick bags, and team luggage.",
      },
      {
        question: "Can we book a charter bus for an entire multi-city hockey season?",
        answer:
          "Yes. We offer discounted seasonal team contracts for AAA minor hockey, prep academies, Junior A/OHL clubs, and university varsity programs.",
      },
    ],
  },
  {
    slug: "multi-day-tours-sightseeing",
    name: "Multi-Day Tours & Sightseeing",
    shortName: "Multi-Day Tours",
    navGroup: true,
    metaTitle: "Multi-Day Coach Tours & Private Sightseeing Bus Canada | Coach Canada Tours",
    metaDescription:
      "Private multi-day motorcoach charters across the Canadian Rockies, Niagara Falls, Old Quebec & Maritime loops. Panoramic windows, tour director mic & bilingual options.",
    targetKeywords: [
      "multi-day coach tour charter Canada",
      "private sightseeing bus rental Canada",
      "Canadian Rockies charter bus",
      "Eastern Canada coach bus hire",
    ],
    heroHeadline: "Private Multi-Day Motorcoach Tours Across Iconic Canada",
    heroSubheadline:
      "Explore Banff, Jasper, Whistler, Niagara Falls, Ottawa, Montreal, and Old Quebec at your group's pace in panoramic highway coaches piloted by experienced touring drivers.",
    image: "/images/dest-niagara.jpg",
    startingRateCad: "From $1,650 CAD / day",
    highlights: [
      {
        title: "Panoramic Touring Windows",
        description:
          "Elevated stadium-style seating and expansive tinted windows frame Rocky Mountain glaciers, autumn Laurentian foliage, and Niagara Gorge.",
      },
      {
        title: "Dedicated Tour Director Seat & PA",
        description:
          "Front jump seat with crystal-clear wireless PA microphone lets your step-on guide narrate every kilometre effortlessly.",
      },
      {
        title: "Multi-Province Regulatory Compliance",
        description:
          "Seamless cross-border interprovincial permits (Ontario–Quebec, BC–Alberta) and Parks Canada commercial operating passes handled.",
      },
      {
        title: "Inbound Tour Operator Partner",
        description:
          "Trusted ground-transport partner for international travel agencies, senior clubs, alumni associations, and photography expeditions.",
      },
    ],
    canadianVenues: [
      "Banff, Lake Louise, Icefields Parkway & Jasper National Park",
      "Niagara Falls, Niagara-on-the-Lake & Thousand Islands",
      "Montreal, Mont-Tremblant, Quebec City & Charlevoix",
      "Vancouver, Sea-to-Sky Highway, Whistler & Victoria (BC Ferries)",
      "Ottawa Tulip Festival & Rideau Canal",
      "Atlantic Canada — Halifax, Peggy's Cove & Cabot Trail",
    ],
    recommendedFleetSlugs: [
      "56-passenger-luxury-motorcoach",
      "executive-coach-46-55",
      "wheelchair-accessible-coaches",
    ],
    relatedLocationSlugs: [
      "banff-charter-bus",
      "niagara-falls-charter-bus",
      "quebec-city-coach-hire",
      "vancouver-bus-rental",
    ],
    relatedRouteSlugs: [
      "calgary-to-banff",
      "toronto-to-niagara-falls",
      "vancouver-to-whistler",
      "montreal-to-quebec-city",
    ],
    bodySections: [
      {
        heading: "Custom Multi-Day Canadian Itineraries Built Around Transport Canada Rules",
        paragraphs: [
          "Planning a 5- to 14-day coach tour across Canada requires careful adherence to federal Hours of Service regulations (maximum 13 hours driving / 14 hours on-duty per day). Our itinerary planners review your daily stops, hotel transfers, and Parks Canada permits in advance so your tour flows smoothly without last-minute schedule surprises.",
        ],
      },
    ],
    faqs: [
      {
        question: "Who arranges the driver's hotel room on multi-day Canadian tours?",
        answer:
          "Typically the chartering group or tour operator reserves a single private hotel room for the driver at the group's hotel, or we can bundle driver lodging into your all-inclusive CAD quote.",
      },
      {
        question: "Can our charter coach board BC Ferries to Victoria and Vancouver Island?",
        answer:
          "Yes! Our BC touring coaches routinely book commercial BC Ferries reservations between Tsawwassen and Swartz Bay for Victoria and Butchart Gardens itineraries.",
      },
    ],
  },
  {
    slug: "employee-recurring-shuttles",
    name: "Employee & Recurring Shuttles",
    shortName: "Employee Shuttles",
    navGroup: true,
    metaTitle: "Employee Commuter Shuttles & Recurring Charter Buses Canada | Coach Canada Tours",
    metaDescription:
      "Turnkey daily employee commuter shuttles, GO Train / REM / SkyTrain last-mile loops, and industrial workforce transport across Canada. Live GPS & CAD contracts.",
    targetKeywords: [
      "employee shuttle bus Canada",
      "corporate commuter shuttle Toronto",
      "workforce shuttle service Alberta",
      "recurring charter bus contract Canada",
    ],
    heroHeadline: "Reliable Employee Commuter & Recurring Workforce Shuttles",
    heroSubheadline:
      "Attract talent, bridge transit last-mile gaps (GO Transit, Montreal REM, SkyTrain, O-Train), and cut parking congestion with dedicated daily shuttle programs.",
    image: "/images/fleet-minibus.jpg",
    startingRateCad: "Custom Monthly CAD Contracts",
    highlights: [
      {
        title: "Last-Mile Transit Connections",
        description:
          "Scheduled morning and afternoon peaks connecting business parks in Mississauga, Markham, Kanata, Burnaby, and Laval to regional rail.",
      },
      {
        title: "Hospital, Film & Construction Crew Loops",
        description:
          "24/7 shift-change shuttles between off-site parking lots, hospital campuses, studio backlots, and major infrastructure sites.",
      },
      {
        title: "Consistent Drivers & Backup Guarantee",
        description:
          "Assigned primary drivers who know your route plus standby reserve fleet so your shifts never miss a beat.",
      },
      {
        title: "ESG & Ridership Reporting",
        description:
          "Monthly ridership logs and estimated CO₂ emissions savings to support your organization's Canadian sustainability goals.",
      },
    ],
    canadianVenues: [
      "Greater Toronto Area (Mississauga Airport Corporate Centre, Markham, Vaughan)",
      "Ottawa Kanata North Tech Park",
      "Greater Montreal & Technoparc Saint-Laurent",
      "Metro Vancouver (Burnaby, Richmond, Surrey, North Shore Studios)",
      "Calgary & Edmonton Industrial Corridors",
    ],
    recommendedFleetSlugs: [
      "minibus-mini-coach-24-33",
      "56-passenger-luxury-motorcoach",
      "14-passenger-executive-sprinter-van",
    ],
    relatedLocationSlugs: [
      "toronto-charter-bus",
      "montreal-coach-hire",
      "vancouver-bus-rental",
      "ottawa-coach-charter",
    ],
    relatedRouteSlugs: ["toronto-to-niagara-falls", "ottawa-to-montreal"],
    bodySections: [
      {
        heading: "Turn Commute Time Into Productive, Stress-Free Work Time",
        paragraphs: [
          "Across Canada's fastest-growing suburban tech parks, logistics centres, and hospital precincts, parking shortages and long commutes hurt retention. A branded recurring employee shuttle equipped with reliable Wi-Fi and comfortable seating gives your staff a perk they use twice every single day.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the minimum contract length for a recurring employee shuttle?",
        answer:
          "We offer flexible agreements ranging from 2-week construction/parking displacement shuttles to annual multi-vehicle corporate commuter contracts.",
      },
      {
        question: "Can employees track the shuttle location on their phones?",
        answer:
          "Yes. Recurring shuttle clients can enable live GPS shuttle tracking links so staff see exact arrival ETAs in real time, especially helpful during cold Canadian winter mornings.",
      },
    ],
  },
  {
    slug: "ski-winter-resort-transfers",
    name: "Ski & Winter Resort Transfers",
    shortName: "Ski & Winter Resorts",
    navGroup: false,
    metaTitle: "Ski & Winter Resort Charter Bus Transfers Canada | Whistler, Banff, Tremblant",
    metaDescription:
      "Winter-equipped charter buses & AWD Sprinters to Whistler Blackcomb, Banff, Lake Louise, Mont-Tremblant & Blue Mountain. Spacious ski/snowboard luggage bays.",
    targetKeywords: [
      "ski resort charter bus Canada",
      "Whistler group ski shuttle",
      "Banff Lake Louise private bus",
      "Mont-Tremblant ski charter bus",
    ],
    heroHeadline: "Winter-Ready Ski & Mountain Resort Charter Bus Transfers",
    heroSubheadline:
      "Conquer Canadian winter highways safely with private group charters to Whistler Blackcomb, Banff & Lake Louise, Mont-Tremblant, and Blue Mountain.",
    image: "/images/hero-motorcoach.jpg",
    startingRateCad: "From $1,250 CAD / trip",
    highlights: [
      {
        title: "Mountain-Certified Winter Fleet",
        description:
          "Winter-rated tires, commercial snow chains where mandated on BC's Sea-to-Sky Highway, and heavy-duty cabin heating.",
      },
      {
        title: "Room for Skis, Snowboards & Boot Bags",
        description:
          "Weather-sealed underfloor bays easily store skis, snowboard bags, poles, and winter suitcases without cramping passenger legroom.",
      },
      {
        title: "Direct Airport-to-Chalet Transfers",
        description:
          "Nonstop private pickups from YVR to Whistler, YYC to Banff/Lake Louise, YUL to Mont-Tremblant, and YYZ to Blue Mountain.",
      },
      {
        title: "Corporate Ski Retreats & Ski Clubs",
        description:
          "Ideal for university ski clubs, corporate winter offsites, and multi-family ski vacations.",
      },
    ],
    canadianVenues: [
      "Whistler Blackcomb, British Columbia (via Sea-to-Sky Highway 99)",
      "Banff Sunshine Village, Lake Louise & Mt. Norquay, Alberta",
      "Mont-Tremblant & Mont-Sainte-Anne, Quebec",
      "Blue Mountain Resort & Collingwood, Ontario",
      "Big White, Sun Peaks & Revelstoke, British Columbia",
    ],
    recommendedFleetSlugs: [
      "56-passenger-luxury-motorcoach",
      "minibus-mini-coach-24-33",
      "14-passenger-executive-sprinter-van",
    ],
    relatedLocationSlugs: [
      "whistler-group-shuttle",
      "banff-charter-bus",
      "calgary-charter-bus",
      "montreal-coach-hire",
    ],
    relatedRouteSlugs: ["vancouver-to-whistler", "calgary-to-banff"],
    bodySections: [
      {
        heading: "Engineered for Canada's Iconic Mountain Corridors",
        paragraphs: [
          "Driving unfamiliar snowy mountain highways in rental SUVs is the #1 stress point of any group ski trip. Our experienced Canadian winter motorcoach operators navigate Highway 99 to Whistler, the Trans-Canada Highway into Banff National Park, Autoroute 15/117 to Mont-Tremblant, and Highway 26 to Blue Mountain every day of the season.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do your ski charter buses allow ski and snowboard bags at no extra charge?",
        answer:
          "Yes! All ski bags, snowboard cases, and boot bags ride in our underfloor luggage bays at zero extra baggage fee.",
      },
      {
        question: "Can we stop for groceries or lift-ticket pickup on the way from YYC or YVR?",
        answer:
          "Of course. Just let our coordinator know when booking and we will build a 30- to 45-minute stop in Squamish (en route to Whistler) or Canmore (en route to Banff) into your itinerary.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
