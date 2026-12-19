export type EnquiryStatus = "new" | "contacted" | "quoted" | "booked";

export interface EnquiryRecord {
  id: string;
  referenceNumber: string;
  tripType: string;
  tripMode: "roundtrip" | "oneway" | "multiday";
  pickup: string;
  destination: string;
  departureDate: string;
  returnDate: string | null;
  passengers: number;
  vehicleSlug: string;
  vehicleName: string;
  estimatedCoaches: number;
  amenities: string[];
  fullName: string;
  organization: string | null;
  email: string;
  phone: string;
  notes: string | null;
  status: EnquiryStatus;
  submittedDate: string; // YYYY-MM-DD in America/Toronto
  createdAtIso: string;
  source: string;
}

export interface DailyBucket {
  dateKey: string;
  label: string;
  count: number;
  passengers: number;
}

export interface DailyEnquiryStats {
  torontoToday: string;
  todayCount: number;
  yesterdayCount: number;
  last7DaysCount: number;
  last30DaysCount: number;
  totalCount: number;
  todayPassengers: number;
  totalPassengers: number;
  dailySeries: DailyBucket[];
  byTripType: { tripType: string; count: number }[];
  byStatus: Record<EnquiryStatus, number>;
}

const TORONTO_TZ = "America/Toronto";

export function getTorontoDateKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TORONTO_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  utc.setUTCDate(utc.getUTCDate() + deltaDays);
  const yy = utc.getUTCFullYear();
  const mm = String(utc.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(utc.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function formatShortLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
  }).format(utc);
}

export function computeDailyEnquiryStats(
  enquiries: EnquiryRecord[],
  days = 14
): DailyEnquiryStats {
  const safeDays = Math.min(90, Math.max(7, days));
  const torontoToday = getTorontoDateKey(new Date());
  const yesterday = shiftDateKey(torontoToday, -1);
  const cutoff7 = shiftDateKey(torontoToday, -6);
  const cutoff30 = shiftDateKey(torontoToday, -29);

  const buckets = new Map<string, DailyBucket>();
  for (let i = safeDays - 1; i >= 0; i--) {
    const key = shiftDateKey(torontoToday, -i);
    buckets.set(key, {
      dateKey: key,
      label: formatShortLabel(key),
      count: 0,
      passengers: 0,
    });
  }

  let todayCount = 0;
  let yesterdayCount = 0;
  let last7DaysCount = 0;
  let last30DaysCount = 0;
  let todayPassengers = 0;
  let totalPassengers = 0;

  const tripTypeCounts = new Map<string, number>();
  const byStatus: Record<EnquiryStatus, number> = {
    new: 0,
    contacted: 0,
    quoted: 0,
    booked: 0,
  };

  for (const item of enquiries) {
    const dateKey =
      item.submittedDate && /^\d{4}-\d{2}-\d{2}$/.test(item.submittedDate)
        ? item.submittedDate
        : getTorontoDateKey(new Date(item.createdAtIso || Date.now()));

    const pax = Number.isFinite(item.passengers) ? item.passengers : 0;
    totalPassengers += pax;

    if (dateKey === torontoToday) {
      todayCount += 1;
      todayPassengers += pax;
    }
    if (dateKey === yesterday) {
      yesterdayCount += 1;
    }
    if (dateKey >= cutoff7 && dateKey <= torontoToday) {
      last7DaysCount += 1;
    }
    if (dateKey >= cutoff30 && dateKey <= torontoToday) {
      last30DaysCount += 1;
    }

    const bucket = buckets.get(dateKey);
    if (bucket) {
      bucket.count += 1;
      bucket.passengers += pax;
    }

    const serviceName = item.tripType || "General Charter";
    tripTypeCounts.set(serviceName, (tripTypeCounts.get(serviceName) ?? 0) + 1);

    const status: EnquiryStatus =
      item.status === "contacted" || item.status === "quoted" || item.status === "booked"
        ? item.status
        : "new";
    byStatus[status] += 1;
  }

  const byTripType = Array.from(tripTypeCounts.entries())
    .map(([tripType, count]) => ({ tripType, count }))
    .sort((a, b) => b.count - a.count);

  return {
    torontoToday,
    todayCount,
    yesterdayCount,
    last7DaysCount,
    last30DaysCount,
    totalCount: enquiries.length,
    todayPassengers,
    totalPassengers,
    dailySeries: Array.from(buckets.values()),
    byTripType,
    byStatus,
  };
}
