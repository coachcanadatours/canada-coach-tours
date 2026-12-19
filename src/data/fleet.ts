export interface FleetVehicle {
  slug: string;
  name: string;
  shortName: string;
  capacity: string;
  passengerMin: number;
  passengerMax: number;
  dailyRateCad: string;
  hourlyRateCad: string;
  tagline: string;
  description: string;
  image: string;
  luggageCapacity: string;
  washroom: boolean;
  wifiAndPower: boolean;
  wheelchairOption: boolean;
  idealFor: string[];
  amenities: string[];
  specs: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    slug: "56-passenger-luxury-motorcoach",
    name: "56-Passenger Luxury Motorcoach",
    shortName: "56-Passenger Motorcoach",
    capacity: "56 Passengers",
    passengerMin: 40,
    passengerMax: 56,
    dailyRateCad: "$1,550 – $2,400 CAD / day",
    hourlyRateCad: "$195 – $235 CAD / hr",
    tagline:
      "Flagship highway touring coach built for long-distance Canadian travel, major conferences, and sports teams.",
    description:
      "Engineered for coast-to-coast comfort across Ontario, Quebec, British Columbia, and Alberta, our 56-passenger Prevost and MCI luxury motorcoaches combine whispering cabin acoustics with deep underfloor luggage bays, winter-grade climate control, onboard washrooms, and three-point seat belts at every seat.",
    image: "/images/hero-motorcoach.jpg",
    luggageCapacity: "56 large suitcases + carry-ons (underfloor pass-through bays)",
    washroom: true,
    wifiAndPower: true,
    wheelchairOption: true,
    idealFor: [
      "Corporate Conferences & Trade Shows",
      "Multi-Day Canadian Rockies & Eastern Canada Tours",
      "OHL, Junior & Minor Hockey Teams",
      "Large University & High School Field Trips",
      "Airport Transfers for Large Delegations",
    ],
    amenities: [
      "Plush reclining ergonomic seating with 3-point seat belts",
      "Onboard climate-controlled washroom",
      "Complimentary high-speed Canadian LTE Wi-Fi & 110V/USB outlets",
      "Massive underfloor luggage bays for hockey bags, skis & trade-show crates",
      "Panoramic tinted double-pane winterized windows",
      "Multi-monitor DVD/HDMI AV system & wireless PA microphone",
      "Overhead aircraft-style enclosed parcel racks with reading lights",
    ],
    specs: [
      { label: "Seating Capacity", value: "Up to 56 passengers + tour director seat" },
      { label: "Models", value: "Prevost H3-45 / Prevost X3-45 / MCI J4500" },
      { label: "Underfloor Storage", value: "Up to 470 cu. ft. weather-sealed bays" },
      { label: "Restroom", value: "Full-size onboard flush washroom" },
      { label: "Winter Readiness", value: "Winter tires, heated mirrors, dual-zone HVAC" },
      { label: "Safety Systems", value: "Electronic Stability Control, lane-departure warning, GPS" },
    ],
    faqs: [
      {
        question: "How much luggage fits in a 56-passenger motorcoach?",
        answer:
          "Underfloor pass-through luggage bays easily hold one full-size 28-inch suitcase per passenger (56+ suitcases), plus overhead racks inside the cabin for backpacks and carry-on bags. Sports teams can fit 25+ hockey equipment bags and stick bags comfortably.",
      },
      {
        question: "Are 56-passenger coaches equipped for winter highways like Banff or Whistler?",
        answer:
          "Yes. Every highway motorcoach operating on mountain corridors such as the Sea-to-Sky Highway (BC) or Trans-Canada Highway to Banff/Lake Louise meets provincial winter-tire/chain regulations and features dual-zone cabin heating.",
      },
    ],
  },
  {
    slug: "executive-coach-46-55",
    name: "46-55 Passenger Executive Coach",
    shortName: "46-55 Executive Coach",
    capacity: "46–55 Passengers",
    passengerMin: 34,
    passengerMax: 55,
    dailyRateCad: "$1,650 – $2,550 CAD / day",
    hourlyRateCad: "$205 – $245 CAD / hr",
    tagline:
      "Upgraded leather-trimmed executive seating and conference tables for VIP corporate delegations and premium tours.",
    description:
      "Designed for board retreats, diplomatic delegations in Ottawa, and luxury corporate hospitality in Toronto, Montreal, and Vancouver, our 46–55 passenger executive coaches offer extra legroom, supple leather upholstery, hardwood-style flooring, and optional card/conference table configurations.",
    image: "/images/fleet-executive-interior.jpg",
    luggageCapacity: "50+ suitcases in spacious underfloor compartments",
    washroom: true,
    wifiAndPower: true,
    wheelchairOption: true,
    idealFor: [
      "Executive Retreats & Board Offsites",
      "Diplomatic & Government Delegations",
      "Luxury Winery & Culinary Tours",
      "VIP Convention Centre Transfers",
      "Premium Multi-Day Sightseeing Groups",
    ],
    amenities: [
      "Full leather high-back reclining executive seats with extra pitch",
      "Optional rear conference / hospitality tables",
      "High-speed dual-SIM Canadian Wi-Fi for video calls on the move",
      "Individual 110V AC & USB-C charging ports at every seat",
      "Hardwood-look aisle flooring & warm ambient LED cabin lighting",
      "Onboard executive washroom & bottled water cooler",
      "HDMI presentation hookup to cabin HD monitors",
    ],
    specs: [
      { label: "Seating Capacity", value: "46 to 55 executive passengers" },
      { label: "Interior Finish", value: "Charcoal leather, wood-grain flooring, privacy shades" },
      { label: "Connectivity", value: "Enterprise-grade 5G/LTE Wi-Fi + 110V/USB-C" },
      { label: "Restroom", value: "Onboard sanitized washroom" },
      { label: "Luggage", value: "Pass-through underfloor bays + overhead bins" },
      { label: "Driver Uniform", value: "Suited chauffeur / bilingual option available" },
    ],
    faqs: [
      {
        question: "What is the difference between a standard 56-passenger coach and an executive coach?",
        answer:
          "Executive coaches remove one or two rows of seats to add noticeably more legroom, upgrade to plush leather seating and wood-grain flooring, include stronger enterprise Wi-Fi, and often feature hospitality tables ideal for corporate briefings en route.",
      },
      {
        question: "Can we brand the headrests or display our company logo on the coach?",
        answer:
          "Yes. For corporate conferences and roadshows, we can arrange custom magnetic exterior door signs, branded headrest covers, and digital welcome screens inside the cabin.",
      },
    ],
  },
  {
    slug: "minibus-mini-coach-24-33",
    name: "24-33 Passenger Minibus / Mini-Coach",
    shortName: "24-33 Minibus",
    capacity: "24–33 Passengers",
    passengerMin: 15,
    passengerMax: 33,
    dailyRateCad: "$950 – $1,650 CAD / day",
    hourlyRateCad: "$145 – $185 CAD / hr",
    tagline:
      "Agile luxury mini-coach built for downtown shuttles, Niagara & Okanagan winery weddings, and mid-size teams.",
    description:
      "When your group is too large for vans yet wants nimble urban manoeuvrability through downtown Toronto, Old Montreal, or narrow winery lanes in Niagara-on-the-Lake, our 24–33 passenger luxury mini-coaches deliver full motorcoach polish in a compact footprint.",
    image: "/images/fleet-minibus.jpg",
    luggageCapacity: "24–30 medium suitcases in rear dedicated luggage compartment",
    washroom: false,
    wifiAndPower: true,
    wheelchairOption: true,
    idealFor: [
      "Wedding Guest Hotel-to-Venue Shuttles",
      "Corporate Airport Transfers (YYZ, YUL, YVR, YYC)",
      "Niagara-on-the-Lake & Okanagan Winery Tours",
      "Daily Employee & Campus Commuter Loops",
      "Small Sports Teams & Private Sightseeing Groups",
    ],
    amenities: [
      "High-back leatherette reclining seats with armrests & seat belts",
      "Dedicated rear luggage bay + interior overhead parcel shelves",
      "Panoramic frameless touring windows for sightseeing",
      "High-output Canadian winter heater & rooftop air conditioning",
      "USB charging ports, Bluetooth audio & PA microphone",
      "Easy-entry wide electric bi-fold passenger door",
    ],
    specs: [
      { label: "Seating Capacity", value: "24, 28, or 33 passengers" },
      { label: "Chassis", value: "Ford F-550 / Freightliner executive mini-coach" },
      { label: "Luggage", value: "Rear enclosed luggage bay (up to 30 bags)" },
      { label: "Restroom", value: "Not standard (scheduled comfort stops included)" },
      { label: "Turning Radius", value: "Ideal for downtown hotels & rural winery estates" },
      { label: "Wi-Fi", value: "Available upon request" },
    ],
    faqs: [
      {
        question: "Is a 24–33 passenger minibus good for wedding guest shuttles?",
        answer:
          "It is our #1 choice for Canadian weddings. It fits easily into hotel porte-cochères and boutique winery estates while running continuous loops between ceremonies, receptions, and hotels.",
      },
      {
        question: "Does a 28-passenger minibus have enough room for airport luggage?",
        answer:
          "If every traveller has one large suitcase plus a carry-on, we recommend up to 24 passengers on a 28-passenger mini-coach, or upgrading to a 33-passenger coach with extra luggage depth.",
      },
    ],
  },
  {
    slug: "14-passenger-executive-sprinter-van",
    name: "14-Passenger Executive Sprinter Van",
    shortName: "14-Passenger Sprinter",
    capacity: "11–14 Passengers",
    passengerMin: 6,
    passengerMax: 14,
    dailyRateCad: "$750 – $1,250 CAD / day",
    hourlyRateCad: "$125 – $160 CAD / hr",
    tagline:
      "Discreet Mercedes-Benz VIP transport for C-suite roadshows, private airport pickups, and boutique group excursions.",
    description:
      "Step aboard our high-roof Mercedes-Benz Sprinter executive vans for seamless VIP movement across Canadian financial districts, private FBO aviation terminals, and mountain resorts. Stand-up interior headroom, captain's seating, and whisper-quiet ride quality keep your leadership team productive.",
    image: "/images/fleet-sprinter.jpg",
    luggageCapacity: "12–14 suitcases in rear cargo compartment",
    washroom: false,
    wifiAndPower: true,
    wheelchairOption: false,
    idealFor: [
      "C-Suite Financial Roadshows & Site Visits",
      "Private Aviation / FBO & Airport VIP Transfers",
      "Small Bridal Parties & Family Celebrations",
      "Boutique Banff, Whistler & Mont-Tremblant Transfers",
      "Film Production & Media Crew Transport",
    ],
    amenities: [
      "High-roof stand-up cabin (6'3\" interior height)",
      "Diamond-stitched leather reclining captain's seats",
      "Complimentary high-speed Wi-Fi & 110V/USB-C outlets",
      "Smart TV display with Apple TV / HDMI screen mirroring",
      "Privacy-tinted glass & rear luggage partition",
      "Available AWD configurations for Canadian winter ski trips",
    ],
    specs: [
      { label: "Seating Capacity", value: "11 to 14 passengers" },
      { label: "Vehicle", value: "Mercedes-Benz Sprinter 2500 / 3500 High Roof" },
      { label: "Drivetrain", value: "RWD & Winter-Ready AWD options" },
      { label: "Luggage", value: "Dedicated rear cargo area (ski boxes available)" },
      { label: "Headroom", value: "Full stand-up 6 ft 3 in cabin" },
      { label: "Chauffeur", value: "Uniformed professional chauffeur" },
    ],
    faqs: [
      {
        question: "Can a 14-passenger Sprinter carry ski gear to Whistler or Banff?",
        answer:
          "Yes. For groups of 8–10 travellers with skis or snowboards, we equip our AWD Sprinter vans with enclosed rooftop cargo boxes or rear gear racks so everyone rides comfortably inside.",
      },
      {
        question: "Do you offer meet-and-greet service at YYZ, YUL, YVR, and YYC airports?",
        answer:
          "Yes. Our dispatch tracks incoming flights in real time, and we can provide inside terminal meet-and-greet signage or seamless commercial curbside pickup.",
      },
    ],
  },
  {
    slug: "wheelchair-accessible-coaches",
    name: "Wheelchair-Accessible Coaches",
    shortName: "Wheelchair-Accessible",
    capacity: "20–52 Passengers + 2 Wheelchairs",
    passengerMin: 10,
    passengerMax: 54,
    dailyRateCad: "$1,150 – $2,400 CAD / day",
    hourlyRateCad: "$160 – $235 CAD / hr",
    tagline:
      "AODA- & ACA-compliant accessible motorcoaches and minibuses so every member of your group travels together with dignity.",
    description:
      "Inclusivity is built into our fleet. Coach Canada Tours maintains lift-equipped 52-passenger motorcoaches and 20–24 passenger accessible minibuses engineered to meet Accessibility for Ontarians with Disabilities Act (AODA) and Accessible Canada Act (ACA) standards across every major Canadian hub.",
    image: "/images/fleet-accessible.jpg",
    luggageCapacity: "Full underfloor luggage bays + mobility aid storage",
    washroom: true,
    wifiAndPower: true,
    wheelchairOption: true,
    idealFor: [
      "Senior Community & Retirement Residence Outings",
      "Inclusive School & University Field Trips",
      "Accessible Corporate Conferences & Government Events",
      "Multi-Generational Family Weddings & Tours",
      "Adaptive Sports Teams & Para-Athletics",
    ],
    amenities: [
      "Heavy-duty BraunAbility / Ricon hydraulic wheelchair lift (up to 800 lbs)",
      "Q'Straint 4-point wheelchair securement stations for up to 2 mobility devices",
      "Wide-aisle cabin layout with priority front seating & grab handrails",
      "High-contrast step edging & kneeling air suspension for low step-in",
      "Full Wi-Fi, climate control, PA system & washroom (on full-size coaches)",
      "Drivers trained in accessible boarding & passenger assistance protocols",
    ],
    specs: [
      { label: "Accessible Positions", value: "1 to 2 secured wheelchair/scooter stations" },
      { label: "Total Capacity", value: "Up to 52 seated + 2 wheelchairs (or 20+2 minibus)" },
      { label: "Compliance", value: "CSA D409, AODA (Ontario) & ACA federal standards" },
      { label: "Lift Capacity", value: "Up to 800 lb (363 kg) hydraulic platform lift" },
      { label: "Notice Needed", value: "Please advise wheelchair count at booking (no surcharge)" },
      { label: "Pricing Policy", value: "Same transparent CAD rates as standard fleet" },
    ],
    faqs: [
      {
        question: "Is there an extra fee to request a wheelchair-accessible charter bus?",
        answer:
          "No. We never charge discriminatory surcharges for accessible vehicles. Simply tell us the number of wheelchair positions needed when requesting your quote so we assign an equipped coach.",
      },
      {
        question: "Can motorized wheelchairs and mobility scooters use the hydraulic lift?",
        answer:
          "Yes. Our commercial hydraulic lifts support standard manual wheelchairs, power chairs, and most mobility scooters up to 800 lbs (363 kg), with Q'Straint tie-downs securing the chair safely during transit.",
      },
    ],
  },
];

export function getFleetBySlug(slug: string): FleetVehicle | undefined {
  return FLEET_VEHICLES.find((v) => v.slug === slug);
}
