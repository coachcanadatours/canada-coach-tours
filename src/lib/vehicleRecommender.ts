import { z } from "zod";
import { FLEET_VEHICLES, type FleetVehicle } from "@/data/fleet";

export const ParsedTripSchema = z.object({
  totalPassengers: z
    .number()
    .int()
    .min(1)
    .max(5000)
    .describe("Total number of people travelling (players + coaches + chaperones + guests + wheelchair users)."),
  wheelchairUsers: z
    .number()
    .int()
    .min(0)
    .max(50)
    .describe("Number of passengers requiring wheelchair/scooter lift and securement."),
  hockeyBags: z
    .number()
    .int()
    .min(0)
    .max(500)
    .describe("Number of player hockey equipment bags."),
  goalieKits: z
    .number()
    .int()
    .min(0)
    .max(50)
    .describe("Number of goalie equipment sets/bags (much larger than player bags)."),
  skiOrSnowboardBags: z
    .number()
    .int()
    .min(0)
    .max(500)
    .describe("Number of ski bags, snowboard bags, or ski/boot sets."),
  largeSuitcases: z
    .number()
    .int()
    .min(0)
    .max(5000)
    .describe("Number of full-size checked airport suitcases or large overnight duffels."),
  carryOnBags: z
    .number()
    .int()
    .min(0)
    .max(5000)
    .describe("Number of small carry-on bags or day backpacks."),
  bulkyEquipmentItems: z
    .number()
    .int()
    .min(0)
    .max(500)
    .describe("Other bulky items such as golf bags, bikes, musical instruments, strollers, or trade-show crates."),
  tripType: z
    .enum([
      "sports_hockey",
      "ski_winter",
      "airport_transfer",
      "wedding_winery",
      "corporate_executive",
      "school_trip",
      "multi_day_tour",
      "general_charter",
    ])
    .describe("Best matching Canadian charter trip category."),
  isLongDistanceOrMultiDay: z
    .boolean()
    .describe("True if trip is >2 hours highway driving, intercity (e.g. Toronto–Montreal, Toronto–Ottawa), or overnight/multi-day."),
  wantsExecutiveVip: z
    .boolean()
    .describe("True if the user mentions executive, VIP, C-suite, board retreat, or leather conference seating."),
  wantsBilingualDriver: z
    .boolean()
    .describe("True if the user mentions Quebec, Montreal, Quebec City, Ottawa–Gatineau, French, or bilingual driver."),
  pickupHint: z.string().max(120).describe("Detected pickup city/airport or empty string if unspecified."),
  destinationHint: z.string().max(120).describe("Detected destination city/venue or empty string if unspecified."),
  aiSummary: z
    .string()
    .max(360)
    .describe("Concise 1–2 sentence helpful Canadian charter coordinator note explaining the fit (never mention prices or dollar amounts)."),
});

export type ParsedTrip = z.infer<typeof ParsedTripSchema>;

interface VehicleCargoSpec {
  slug: string;
  seats: number;
  wheelchairSpots: number;
  cargoCuFt: number;
  hasUnderfloorBays: boolean;
  hasWashroom: boolean;
  wineryFriendly: boolean;
}

const VEHICLE_SPECS: Record<string, VehicleCargoSpec> = {
  "14-passenger-executive-sprinter-van": {
    slug: "14-passenger-executive-sprinter-van",
    seats: 14,
    wheelchairSpots: 0,
    cargoCuFt: 85,
    hasUnderfloorBays: false,
    hasWashroom: false,
    wineryFriendly: true,
  },
  "minibus-mini-coach-24-33": {
    slug: "minibus-mini-coach-24-33",
    seats: 33,
    wheelchairSpots: 0,
    cargoCuFt: 155,
    hasUnderfloorBays: false,
    hasWashroom: false,
    wineryFriendly: true,
  },
  "executive-coach-46-55": {
    slug: "executive-coach-46-55",
    seats: 55,
    wheelchairSpots: 0,
    cargoCuFt: 460,
    hasUnderfloorBays: true,
    hasWashroom: true,
    wineryFriendly: false,
  },
  "56-passenger-luxury-motorcoach": {
    slug: "56-passenger-luxury-motorcoach",
    seats: 56,
    wheelchairSpots: 0,
    cargoCuFt: 470,
    hasUnderfloorBays: true,
    hasWashroom: true,
    wineryFriendly: false,
  },
  "wheelchair-accessible-coaches": {
    slug: "wheelchair-accessible-coaches",
    seats: 52,
    wheelchairSpots: 2,
    cargoCuFt: 430,
    hasUnderfloorBays: true,
    hasWashroom: true,
    wineryFriendly: false,
  },
};

// Realistic Canadian cargo volume estimates (cubic feet per item)
const CARGO_CUFT = {
  hockeyBag: 8.5, // Player bag + sticks space
  goalieKit: 15.0, // Goalie pads + oversized bag
  skiOrSnowboardBag: 5.5, // Ski/board bag + boot bag
  largeSuitcase: 4.5, // Standard 28-inch checked luggage
  carryOnOverflow: 1.0, // Portion needing bay space if vehicle lacks full overhead bins
  bulkyItem: 8.5, // Instruments, bikes, golf bags, trade-show cases
};

export interface CargoBreakdownItem {
  label: string;
  count: number;
  cubicFeet: number;
}

export interface VehicleRecommendation {
  parsed: ParsedTrip;
  recommendedVehicle: FleetVehicle;
  vehicleCount: number;
  seatOnlyVehicle: FleetVehicle;
  upgradedForCargoOrNeeds: boolean;
  upgradeReason: string | null;
  totalSeatsAvailable: number;
  seatUtilizationPct: number;
  estimatedCargoCuFt: number;
  totalCargoCapacityCuFt: number;
  cargoUtilizationPct: number;
  cargoBreakdown: CargoBreakdownItem[];
  recommendedAmenities: string[];
  canadianTips: string[];
  coordinatorSummary: string;
  quoteQueryString: string;
}

function getVehicle(slug: string): FleetVehicle {
  return FLEET_VEHICLES.find((v) => v.slug === slug) ?? FLEET_VEHICLES[0];
}

export function calculateVehicleRecommendation(parsed: ParsedTrip): VehicleRecommendation {
  const cargoBreakdown: CargoBreakdownItem[] = [];

  if (parsed.hockeyBags > 0) {
    cargoBreakdown.push({
      label: "Hockey gear & stick bags",
      count: parsed.hockeyBags,
      cubicFeet: Math.round(parsed.hockeyBags * CARGO_CUFT.hockeyBag),
    });
  }
  if (parsed.goalieKits > 0) {
    cargoBreakdown.push({
      label: "Goalie pads & oversized kits",
      count: parsed.goalieKits,
      cubicFeet: Math.round(parsed.goalieKits * CARGO_CUFT.goalieKit),
    });
  }
  if (parsed.skiOrSnowboardBags > 0) {
    cargoBreakdown.push({
      label: "Ski / snowboard & boot bags",
      count: parsed.skiOrSnowboardBags,
      cubicFeet: Math.round(parsed.skiOrSnowboardBags * CARGO_CUFT.skiOrSnowboardBag),
    });
  }
  if (parsed.largeSuitcases > 0) {
    cargoBreakdown.push({
      label: "Full-size checked suitcases",
      count: parsed.largeSuitcases,
      cubicFeet: Math.round(parsed.largeSuitcases * CARGO_CUFT.largeSuitcase),
    });
  }
  if (parsed.bulkyEquipmentItems > 0) {
    cargoBreakdown.push({
      label: "Bulky gear / instruments / crates",
      count: parsed.bulkyEquipmentItems,
      cubicFeet: Math.round(parsed.bulkyEquipmentItems * CARGO_CUFT.bulkyItem),
    });
  }
  if (parsed.carryOnBags > 0) {
    cargoBreakdown.push({
      label: "Carry-on bags / backpacks",
      count: parsed.carryOnBags,
      cubicFeet: Math.round(parsed.carryOnBags * CARGO_CUFT.carryOnOverflow),
    });
  }

  const estimatedCargoCuFt = cargoBreakdown.reduce((sum, item) => sum + item.cubicFeet, 0);

  // What a visitor would typically guess based ONLY on headcount
  let seatOnlySlug = "56-passenger-luxury-motorcoach";
  if (parsed.totalPassengers <= 14) {
    seatOnlySlug = "14-passenger-executive-sprinter-van";
  } else if (parsed.totalPassengers <= 33) {
    seatOnlySlug = "minibus-mini-coach-24-33";
  } else if (parsed.wantsExecutiveVip && parsed.totalPassengers <= 55) {
    seatOnlySlug = "executive-coach-46-55";
  }

  // Actual optimal tier factoring seats + equipment cubic feet + wheelchairs + Canadian highway comfort
  let chosenSlug = seatOnlySlug;
  let upgradeReason: string | null = null;

  const hasHeavyHockeyOrSkiGear =
    parsed.hockeyBags >= 10 || parsed.goalieKits > 0 || parsed.skiOrSnowboardBags >= 10;

  if (parsed.wheelchairUsers > 0) {
    chosenSlug = "wheelchair-accessible-coaches";
    upgradeReason = `Because your group includes ${parsed.wheelchairUsers} passenger${
      parsed.wheelchairUsers > 1 ? "s" : ""
    } using a wheelchair or mobility device, we recommend our AODA- & ACA-compliant wheelchair-accessible coach equipped with a hydraulic lift and Q'Straint 4-point securement stations (with no discriminatory surcharge).`;
  } else if (chosenSlug === "14-passenger-executive-sprinter-van") {
    const sprinterCap = VEHICLE_SPECS["14-passenger-executive-sprinter-van"].cargoCuFt;
    if (estimatedCargoCuFt > sprinterCap || parsed.hockeyBags >= 8 || parsed.goalieKits > 0) {
      if (estimatedCargoCuFt > VEHICLE_SPECS["minibus-mini-coach-24-33"].cargoCuFt || parsed.hockeyBags >= 12) {
        chosenSlug = "56-passenger-luxury-motorcoach";
        upgradeReason = `Although ${parsed.totalPassengers} passengers fit in a 14-passenger Sprinter by seat count, your equipment requires ~${estimatedCargoCuFt} cu. ft. of cargo volume—far exceeding a Sprinter (85 cu. ft.) or minibus (155 cu. ft.). Upgrading to a 56-passenger motorcoach provides 470 cu. ft. of weather-sealed underfloor bays.`;
      } else {
        chosenSlug = "minibus-mini-coach-24-33";
        upgradeReason = `${parsed.totalPassengers} travellers fit in a 14-passenger Sprinter by seat count, but your luggage/gear needs ~${estimatedCargoCuFt} cu. ft. Upgrading to a 24–33 passenger mini-coach adds a dedicated rear luggage bay (155 cu. ft.) so nobody rides with bags on their lap.`;
      }
    }
  } else if (chosenSlug === "minibus-mini-coach-24-33") {
    const minibusCap = VEHICLE_SPECS["minibus-mini-coach-24-33"].cargoCuFt;
    if (estimatedCargoCuFt > minibusCap || hasHeavyHockeyOrSkiGear) {
      chosenSlug = parsed.wantsExecutiveVip
        ? "executive-coach-46-55"
        : "56-passenger-luxury-motorcoach";
      upgradeReason = `While ${parsed.totalPassengers} passengers fit inside a 24–33 passenger minibus by seating alone, your hockey/ski gear or luggage needs ~${estimatedCargoCuFt} cu. ft.—exceeding a minibus rear luggage boot (${minibusCap} cu. ft.). Upgrading to a ${
        parsed.wantsExecutiveVip ? "46–55 passenger executive coach" : "56-passenger luxury motorcoach"
      } unlocks pass-through underfloor bays (470 cu. ft.) plus an onboard washroom.`;
    } else if (parsed.isLongDistanceOrMultiDay && parsed.tripType !== "wedding_winery") {
      chosenSlug = parsed.wantsExecutiveVip
        ? "executive-coach-46-55"
        : "56-passenger-luxury-motorcoach";
      upgradeReason = `For longer highway or multi-day Canadian travel with ${parsed.totalPassengers} passengers, upgrading from a minibus to a full-size highway motorcoach adds an onboard flush washroom, air-ride suspension, and full underfloor luggage storage.`;
    }
  } else if (
    chosenSlug === "56-passenger-luxury-motorcoach" &&
    parsed.wantsExecutiveVip
  ) {
    chosenSlug = "executive-coach-46-55";
  }

  const chosenSpec = VEHICLE_SPECS[chosenSlug];
  const seatedPassengers = Math.max(0, parsed.totalPassengers - parsed.wheelchairUsers);

  const countBySeats = Math.max(1, Math.ceil(seatedPassengers / chosenSpec.seats));
  const countByWheelchairs =
    parsed.wheelchairUsers > 0 && chosenSpec.wheelchairSpots > 0
      ? Math.ceil(parsed.wheelchairUsers / chosenSpec.wheelchairSpots)
      : 1;
  const countByCargo =
    estimatedCargoCuFt > 0 ? Math.ceil(estimatedCargoCuFt / chosenSpec.cargoCuFt) : 1;

  const vehicleCount = Math.max(countBySeats, countByWheelchairs, countByCargo);

  const totalSeatsAvailable =
    vehicleCount * (chosenSpec.seats + (parsed.wheelchairUsers > 0 ? chosenSpec.wheelchairSpots : 0));
  const totalCargoCapacityCuFt = vehicleCount * chosenSpec.cargoCuFt;

  const seatUtilizationPct = Math.min(
    100,
    Math.round((parsed.totalPassengers / totalSeatsAvailable) * 100)
  );
  const cargoUtilizationPct =
    estimatedCargoCuFt === 0
      ? 10
      : Math.min(100, Math.round((estimatedCargoCuFt / totalCargoCapacityCuFt) * 100));

  // Amenities to pre-check on /quote
  const recommendedAmenities = ["wifi", "power"];
  if (chosenSpec.hasWashroom) recommendedAmenities.push("washroom");
  if (parsed.wheelchairUsers > 0) recommendedAmenities.push("wheelchair");
  if (parsed.wantsBilingualDriver) recommendedAmenities.push("bilingual");
  if (
    parsed.hockeyBags > 0 ||
    parsed.goalieKits > 0 ||
    parsed.skiOrSnowboardBags > 0 ||
    parsed.bulkyEquipmentItems > 0
  ) {
    recommendedAmenities.push("gear");
  }

  // Contextual Canadian tips (never prices)
  const canadianTips: string[] = [];
  if (parsed.hockeyBags > 0 || parsed.goalieKits > 0) {
    canadianTips.push(
      "Pass-through underfloor bays keep hockey sticks, goalie pads, and wet gear separate from the heated passenger cabin."
    );
  }
  if (parsed.skiOrSnowboardBags > 0 || parsed.tripType === "ski_winter") {
    canadianTips.push(
      "All mountain-corridor coaches (Whistler Highway 99, Banff/Lake Louise, Mont-Tremblant) are winter-tire and snow-chain compliant."
    );
  }
  if (parsed.tripType === "wedding_winery" && chosenSpec.wineryFriendly) {
    canadianTips.push(
      "Compact wheelbase navigates narrow Niagara-on-the-Lake, Prince Edward County, and Okanagan winery estate driveways smoothly."
    );
  }
  if (parsed.tripType === "airport_transfer") {
    canadianTips.push(
      "Our 24/7 dispatch tracks live arrivals at YYZ, YUL, YVR, YYC & YOW and stages in authorized commercial charter bus bays."
    );
  }
  if (parsed.wantsBilingualDriver) {
    canadianTips.push(
      "Fluently bilingual (English / French) certified motorcoach drivers are available across Quebec, Ottawa–Gatineau, and national routes."
    );
  }
  if (parsed.tripType === "school_trip") {
    canadianTips.push(
      "Every school charter includes 3-point seat belts, CVOR/NSC-audited carriers, and Vulnerable Sector-screened operators."
    );
  }
  if (canadianTips.length === 0) {
    canadianTips.push(
      "Operated by CVOR, CTQ & NSC certified Canadian carriers under Canada Tours Coach LTD with 24/7 dispatch at (416) 444-3000."
    );
  }

  const recommendedVehicle = getVehicle(chosenSlug);
  const seatOnlyVehicle = getVehicle(seatOnlySlug);

  // Build clean pre-filled /quote link
  const params = new URLSearchParams();
  params.set("fleet", recommendedVehicle.slug);
  params.set("passengers", String(parsed.totalPassengers));
  if (parsed.pickupHint) params.set("pickup", parsed.pickupHint);
  if (parsed.destinationHint) params.set("destination", parsed.destinationHint);
  params.set("amenities", recommendedAmenities.join(","));

  const serviceLabelMap: Record<ParsedTrip["tripType"], string> = {
    sports_hockey: "Sports / Hockey Team Charter",
    ski_winter: "Ski & Winter Resort Transfer",
    airport_transfer: "Airport Group Transfer (YYZ / YUL / YVR / YYC)",
    wedding_winery: "Wedding Guest Shuttle",
    corporate_executive: "Corporate Event / Conference",
    school_trip: "School Field Trip / Campus Shuttle",
    multi_day_tour: "Multi-Day Tour / Sightseeing",
    general_charter: "Corporate Event / Conference",
  };
  params.set("service", serviceLabelMap[parsed.tripType]);

  const notesParts: string[] = [
    `AI Capacity Recommender: ${vehicleCount} × ${recommendedVehicle.shortName}`,
  ];
  if (cargoBreakdown.length > 0) {
    notesParts.push(
      `Gear: ${cargoBreakdown.map((c) => `${c.count} ${c.label.toLowerCase()}`).join(", ")} (~${estimatedCargoCuFt} cu. ft.)`
    );
  }
  if (parsed.wheelchairUsers > 0) {
    notesParts.push(`Wheelchair lift stations needed: ${parsed.wheelchairUsers}`);
  }
  params.set("notes", notesParts.join(" | "));

  return {
    parsed,
    recommendedVehicle,
    vehicleCount,
    seatOnlyVehicle,
    upgradedForCargoOrNeeds: chosenSlug !== seatOnlySlug,
    upgradeReason,
    totalSeatsAvailable,
    seatUtilizationPct,
    estimatedCargoCuFt,
    totalCargoCapacityCuFt,
    cargoUtilizationPct,
    cargoBreakdown,
    recommendedAmenities,
    canadianTips,
    coordinatorSummary: parsed.aiSummary,
    quoteQueryString: `/quote?${params.toString()}`,
  };
}

/**
 * Deterministic fallback NLP parser so the recommender still delivers accurate
 * Canadian seat + luggage calculations even if the LLM API is unavailable locally.
 */
export function parsePromptLocally(rawPrompt: string): ParsedTrip {
  const text = rawPrompt.toLowerCase();

  const extractCount = (patterns: RegExp[]): number => {
    for (const regex of patterns) {
      const match = text.match(regex);
      if (match && match[1]) {
        const n = parseInt(match[1], 10);
        if (!Number.isNaN(n) && n > 0) return n;
      }
    }
    return 0;
  };

  const players = extractCount([
    /(\d+)\s+(?:high school\s+|minor\s+|aaa\s+|junior\s+|ohl\s+)?(?:hockey\s+)?players?/,
    /(\d+)\s+(?:grade\s+\d+\s+)?students?/,
    /(\d+)\s+(?:wedding\s+|bridal\s+|corporate\s+|vip\s+|event\s+)?guests?(?!\s+uses?\s+a?\s*wheelchair)/,
    /(\d+)\s+(?:vip\s+|corporate\s+|c-suite\s+)?executives?/,
    /(\d+)\s+athletes?/,
    /(\d+)\s+skiers?/,
    /(\d+)\s+snowboarders?/,
    /(\d+)\s+delegates?/,
    /(\d+)\s+passengers?/,
    /(\d+)\s+people/,
    /(\d+)\s+travellers?/,
    /(\d+)\s+travelers?/,
    /(\d+)\s+seniors?/,
  ]);

  const coachesOrChaperones = extractCount([
    /(\d+)\s+coaches?/,
    /(\d+)\s+chaperones?/,
    /(\d+)\s+teachers?/,
    /(\d+)\s+trainers?/,
    /(\d+)\s+staff/,
  ]);

  const goalieKits = extractCount([/(\d+)\s+goalies?/, /(\d+)\s+goalie\s+(?:kits?|bags?|sets?)/]);
  const wheelchairUsers = extractCount([
    /(\d+)\s+(?:guest[s]?\s+)?(?:in\s+a\s+|using\s+a\s+|uses\s+a\s+)?wheelchairs?/,
    /(\d+)\s+mobility\s+scooters?/,
  ]) || (text.includes("wheelchair") || text.includes("aoda") || text.includes("accessible") ? 1 : 0);

  // If no explicit role number found, take first sensible passenger number
  let totalPassengers = players + coachesOrChaperones + (text.includes("player") ? goalieKits : 0);
  if (totalPassengers === 0) {
    const firstNum = text.match(/\b(\d{1,3})\b/);
    totalPassengers = firstNum ? Math.max(1, parseInt(firstNum[1], 10)) : 24;
  }

  const isHockey = text.includes("hockey") || text.includes("puck") || text.includes("arena");
  const isSki =
    text.includes("ski") ||
    text.includes("snowboard") ||
    text.includes("whistler") ||
    text.includes("banff") ||
    text.includes("tremblant") ||
    text.includes("blue mountain");
  const isAirport =
    text.includes("airport") ||
    text.includes("yyz") ||
    text.includes("yul") ||
    text.includes("yvr") ||
    text.includes("yyc") ||
    text.includes("yow") ||
    text.includes("pearson") ||
    text.includes("flying into") ||
    text.includes("landing at");
  const isWedding =
    text.includes("wedding") ||
    text.includes("winery") ||
    text.includes("bridal") ||
    text.includes("niagara-on-the-lake") ||
    text.includes("okanagan");
  const isSchool =
    text.includes("school") ||
    text.includes("grade ") ||
    text.includes("student") ||
    text.includes("field trip") ||
    text.includes("university") ||
    text.includes("chaperone");
  const isExec =
    text.includes("executive") ||
    text.includes("vip") ||
    text.includes("c-suite") ||
    text.includes("board") ||
    text.includes("roadshow") ||
    text.includes("conference") ||
    text.includes("corporate");

  let hockeyBags = extractCount([/(\d+)\s+(?:full\s+)?(?:hockey\s+)?(?:gear|equipment)\s+bags?/]);
  if (isHockey && hockeyBags === 0) {
    hockeyBags = players > 0 ? players : Math.max(12, totalPassengers - coachesOrChaperones);
  }
  const detectedGoalies = isHockey && goalieKits === 0 && hockeyBags >= 15 ? 2 : goalieKits;

  let skiOrSnowboardBags = extractCount([
    /(\d+)\s+(?:pairs?\s+of\s+)?skis?/,
    /(\d+)\s+snowboards?/,
    /(\d+)\s+ski\s+bags?/,
  ]);
  if (isSki && skiOrSnowboardBags === 0) {
    skiOrSnowboardBags = totalPassengers;
  }

  let largeSuitcases = extractCount([
    /(\d+)\s+(?:large\s+|checked\s+)?suitcases?/,
    /(\d+)\s+luggage/,
  ]);
  if (largeSuitcases === 0 && (isAirport || text.includes("suitcase") || text.includes("multi-day") || text.includes("overnight"))) {
    largeSuitcases = totalPassengers;
  }

  const carryOnBags =
    extractCount([/(\d+)\s+carry-?ons?/]) ||
    (text.includes("carry-on") || text.includes("carry on") || text.includes("backpack")
      ? totalPassengers
      : 0);

  const bulkyEquipmentItems = extractCount([
    /(\d+)\s+(?:golf\s+bags?|bikes?|bicycles?|instruments?|crates?|strollers?)/,
  ]);

  const wantsBilingualDriver =
    text.includes("bilingual") ||
    text.includes("french") ||
    text.includes("montreal") ||
    text.includes("quebec") ||
    text.includes("ottawa") ||
    text.includes("tremblant");

  const isLongDistanceOrMultiDay =
    text.includes("multi-day") ||
    text.includes("overnight") ||
    text.includes("days") ||
    (text.includes("toronto") && (text.includes("montreal") || text.includes("ottawa"))) ||
    (text.includes("calgary") && text.includes("jasper"));

  let tripType: ParsedTrip["tripType"] = "general_charter";
  if (isHockey) tripType = "sports_hockey";
  else if (isSki) tripType = "ski_winter";
  else if (isWedding) tripType = "wedding_winery";
  else if (isSchool) tripType = "school_trip";
  else if (isAirport) tripType = "airport_transfer";
  else if (isExec) tripType = "corporate_executive";
  else if (isLongDistanceOrMultiDay) tripType = "multi_day_tour";

  // Extract rough Canadian city hints
  const cities = [
    "Toronto Pearson (YYZ)",
    "Toronto",
    "Pickering",
    "Niagara-on-the-Lake",
    "Niagara Falls",
    "Ottawa",
    "Montreal",
    "Quebec City",
    "Mont-Tremblant",
    "Vancouver",
    "Whistler",
    "Victoria",
    "Calgary",
    "Banff",
    "Lake Louise",
    "Jasper",
    "Edmonton",
  ];
  const matchedCities = cities.filter((c) => text.includes(c.toLowerCase()));
  const pickupHint = matchedCities[0] || "";
  const destinationHint = matchedCities[1] || (matchedCities.length === 1 && text.includes(" to ") ? matchedCities[0] : "");

  return {
    totalPassengers,
    wheelchairUsers,
    hockeyBags,
    goalieKits: detectedGoalies,
    skiOrSnowboardBags,
    largeSuitcases,
    carryOnBags,
    bulkyEquipmentItems,
    tripType,
    isLongDistanceOrMultiDay,
    wantsExecutiveVip: isExec && !isHockey && !isSchool,
    wantsBilingualDriver,
    pickupHint,
    destinationHint,
    aiSummary: `Calculated seating for ${totalPassengers} travellers${
      hockeyBags > 0
        ? ` plus ${hockeyBags} hockey gear bags`
        : skiOrSnowboardBags > 0
          ? ` plus ${skiOrSnowboardBags} ski/snowboard sets`
          : largeSuitcases > 0
            ? ` plus ${largeSuitcases} suitcases`
            : ""
    } to ensure comfortable legroom and safe cargo storage.`,
  };
}
