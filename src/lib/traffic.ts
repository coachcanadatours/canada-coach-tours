import { getTorontoDateKey } from "@/lib/enquiries";

export interface LivePageBreakdown {
  path: string;
  count: number;
  mobile: number;
  desktop: number;
}

export interface DailyTrafficBucket {
  dateKey: string;
  label: string;
  uniqueVisitors: number;
  pageViews: number;
}

export interface TrafficSummary {
  torontoToday: string;
  liveNowCount: number;
  livePages: LivePageBreakdown[];
  todayVisitors: number;
  todayPageViews: number;
  yesterdayVisitors: number;
  last7DaysVisitors: number;
  last30DaysVisitors: number;
  allTimeVisitors: number;
  allTimePageViews: number;
  mobileSharePct: number;
  desktopSharePct: number;
  dailySeries: DailyTrafficBucket[];
  topPages: { path: string; views: number }[];
  updatedAtIso: string;
}

export const LIVE_WINDOW_MS = 120_000; // 2 minutes = considered "live right now"

const BOT_UA_PATTERN =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|twitterbot|linkedinbot|applebot|ahrefs|semrush|mj12|dotbot|petalbot|bytespider|gptbot|claudebot|chatgpt-user|headlesschrome|lighthouse|pagespeed|pingdom|uptimerobot|vercel-screenshot|python-requests|curl\/|wget\//i;

export function isLikelyBot(userAgent: string | null): boolean {
  if (!userAgent || userAgent.trim().length < 10) return true;
  return BOT_UA_PATTERN.test(userAgent);
}

export function normalizeTrackedPath(rawPath: string): string {
  const cleaned = rawPath.split("?")[0].split("#")[0].trim();
  if (!cleaned || !cleaned.startsWith("/")) return "/";
  if (cleaned.length > 1 && cleaned.endsWith("/")) {
    return cleaned.slice(0, -1).slice(0, 140);
  }
  return cleaned.slice(0, 140);
}

// Firestore map field keys cannot contain '.', '/', '~', '*', '[', ']' cleanly in dot-notation updates
export function encodePageKey(path: string): string {
  return Buffer.from(normalizeTrackedPath(path), "utf8").toString("base64url");
}

export function decodePageKey(encoded: string): string {
  try {
    const decoded = Buffer.from(encoded, "base64url").toString("utf8");
    return decoded.startsWith("/") ? decoded : `/${decoded}`;
  } catch {
    return "/";
  }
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

export interface RawDailyTrafficDoc {
  dateKey: string;
  uniqueVisitors: number;
  pageViews: number;
  mobileViews: number;
  desktopViews: number;
  pages: Record<string, number>;
}

export interface RawLiveSessionDoc {
  currentPath: string;
  deviceType: "mobile" | "desktop";
  lastSeenAtMs: number;
}

export function buildTrafficSummary(
  dailyDocs: RawDailyTrafficDoc[],
  liveSessions: RawLiveSessionDoc[],
  days = 14
): TrafficSummary {
  const safeDays = Math.min(90, Math.max(7, days));
  const torontoToday = getTorontoDateKey(new Date());
  const yesterday = shiftDateKey(torontoToday, -1);
  const cutoff7 = shiftDateKey(torontoToday, -6);
  const cutoff30 = shiftDateKey(torontoToday, -29);
  const windowStart = shiftDateKey(torontoToday, -(safeDays - 1));

  const buckets = new Map<string, DailyTrafficBucket>();
  for (let i = safeDays - 1; i >= 0; i--) {
    const key = shiftDateKey(torontoToday, -i);
    buckets.set(key, {
      dateKey: key,
      label: formatShortLabel(key),
      uniqueVisitors: 0,
      pageViews: 0,
    });
  }

  let todayVisitors = 0;
  let todayPageViews = 0;
  let yesterdayVisitors = 0;
  let last7DaysVisitors = 0;
  let last30DaysVisitors = 0;
  let allTimeVisitors = 0;
  let allTimePageViews = 0;
  let totalMobile = 0;
  let totalDesktop = 0;

  const pageViewTotals = new Map<string, number>();

  for (const doc of dailyDocs) {
    const key = doc.dateKey;
    const visitors = Number.isFinite(doc.uniqueVisitors) ? doc.uniqueVisitors : 0;
    const views = Number.isFinite(doc.pageViews) ? doc.pageViews : 0;

    allTimeVisitors += visitors;
    allTimePageViews += views;

    if (key === torontoToday) {
      todayVisitors += visitors;
      todayPageViews += views;
    }
    if (key === yesterday) {
      yesterdayVisitors += visitors;
    }
    if (key >= cutoff7 && key <= torontoToday) {
      last7DaysVisitors += visitors;
    }
    if (key >= cutoff30 && key <= torontoToday) {
      last30DaysVisitors += visitors;
    }

    const bucket = buckets.get(key);
    if (bucket) {
      bucket.uniqueVisitors += visitors;
      bucket.pageViews += views;
    }

    if (key >= windowStart && key <= torontoToday) {
      totalMobile += Number.isFinite(doc.mobileViews) ? doc.mobileViews : 0;
      totalDesktop += Number.isFinite(doc.desktopViews) ? doc.desktopViews : 0;

      for (const [encodedKey, count] of Object.entries(doc.pages || {})) {
        if (!Number.isFinite(count) || count <= 0) continue;
        const decodedPath = decodePageKey(encodedKey);
        pageViewTotals.set(decodedPath, (pageViewTotals.get(decodedPath) ?? 0) + count);
      }
    }
  }

  // Group currently active live sessions by path
  const liveByPath = new Map<string, LivePageBreakdown>();
  for (const s of liveSessions) {
    const path = normalizeTrackedPath(s.currentPath || "/");
    const existing = liveByPath.get(path) || { path, count: 0, mobile: 0, desktop: 0 };
    existing.count += 1;
    if (s.deviceType === "mobile") existing.mobile += 1;
    else existing.desktop += 1;
    liveByPath.set(path, existing);
  }

  const livePages = Array.from(liveByPath.values()).sort((a, b) => b.count - a.count);
  const topPages = Array.from(pageViewTotals.entries())
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  const deviceTotal = totalMobile + totalDesktop;
  const mobileSharePct = deviceTotal > 0 ? Math.round((totalMobile / deviceTotal) * 100) : 0;
  const desktopSharePct = deviceTotal > 0 ? 100 - mobileSharePct : 0;

  return {
    torontoToday,
    liveNowCount: liveSessions.length,
    livePages,
    todayVisitors,
    todayPageViews,
    yesterdayVisitors,
    last7DaysVisitors,
    last30DaysVisitors,
    allTimeVisitors,
    allTimePageViews,
    mobileSharePct,
    desktopSharePct,
    dailySeries: Array.from(buckets.values()),
    topPages,
    updatedAtIso: new Date().toISOString(),
  };
}
