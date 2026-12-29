import { NextResponse } from "next/server";
import {
  collection,
  doc,
  getDocs,
  increment,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { z } from "zod";
import { db } from "@/lib/firebase";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getTorontoDateKey } from "@/lib/enquiries";
import {
  LIVE_WINDOW_MS,
  buildTrafficSummary,
  encodePageKey,
  isLikelyBot,
  normalizeTrackedPath,
  type RawDailyTrafficDoc,
  type RawLiveSessionDoc,
} from "@/lib/traffic";

const PingSchema = z.object({
  sessionId: z.string().trim().min(8).max(80).regex(/^[a-zA-Z0-9_-]+$/),
  path: z.string().trim().min(1).max(200),
  isPageView: z.boolean().default(false),
  isNewDailyVisitor: z.boolean().default(false),
  deviceType: z.enum(["mobile", "desktop"]).default("desktop"),
  referrer: z.string().trim().max(200).nullable().optional(),
});

export async function POST(req: Request) {
  try {
    const userAgent = req.headers.get("user-agent");
    if (isLikelyBot(userAgent)) {
      return NextResponse.json({ ok: true, ignored: "bot" });
    }

    const body = await req.json().catch(() => null);
    const parsed = PingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
    }

    const normalizedPath = normalizeTrackedPath(parsed.data.path);
    if (normalizedPath.startsWith("/admin") || normalizedPath.startsWith("/api")) {
      return NextResponse.json({ ok: true, ignored: "internal" });
    }

    const nowMs = Date.now();
    const dateKey = getTorontoDateKey(new Date(nowMs));

    const writes: Promise<unknown>[] = [
      setDoc(
        doc(db, "liveSessions", parsed.data.sessionId),
        {
          sessionId: parsed.data.sessionId,
          currentPath: normalizedPath,
          deviceType: parsed.data.deviceType,
          dateKey,
          lastSeenAtMs: nowMs,
          ...(parsed.data.referrer ? { referrer: parsed.data.referrer } : {}),
          ...(parsed.data.isPageView ? { pageViews: increment(1) } : {}),
        },
        { merge: true }
      ),
    ];

    if (parsed.data.isPageView) {
      const encodedKey = encodePageKey(normalizedPath);
      writes.push(
        setDoc(
          doc(db, "dailyTraffic", dateKey),
          {
            dateKey,
            pageViews: increment(1),
            ...(parsed.data.isNewDailyVisitor ? { uniqueVisitors: increment(1) } : {}),
            ...(parsed.data.deviceType === "mobile"
              ? { mobileViews: increment(1) }
              : { desktopViews: increment(1) }),
            pages: {
              [encodedKey]: increment(1),
            },
            updatedAtMs: nowMs,
          },
          { merge: true }
        )
      );
    }

    await Promise.race([
      Promise.all(writes),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Traffic write timeout")), 5000)
      ),
    ]);

    return NextResponse.json({ ok: true, dateKey });
  } catch {
    // Never break client UX if Firestore temporarily times out
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}

export async function GET(req: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const daysParam = Number(url.searchParams.get("days")) || 14;
  const activeCutoffMs = Date.now() - LIVE_WINDOW_MS;

  try {
    const [dailySnap, liveSnap] = await Promise.race([
      Promise.all([
        getDocs(collection(db, "dailyTraffic")),
        getDocs(
          query(
            collection(db, "liveSessions"),
            where("lastSeenAtMs", ">=", activeCutoffMs)
          )
        ),
      ]),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Firestore traffic read timeout")), 8000)
      ),
    ]);

    const dailyDocs: RawDailyTrafficDoc[] = dailySnap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      const rawPages =
        raw.pages && typeof raw.pages === "object"
          ? (raw.pages as Record<string, unknown>)
          : {};
      const pages: Record<string, number> = {};
      for (const [k, v] of Object.entries(rawPages)) {
        if (typeof v === "number") pages[k] = v;
      }

      return {
        dateKey: typeof raw.dateKey === "string" ? raw.dateKey : d.id,
        uniqueVisitors: typeof raw.uniqueVisitors === "number" ? raw.uniqueVisitors : 0,
        pageViews: typeof raw.pageViews === "number" ? raw.pageViews : 0,
        mobileViews: typeof raw.mobileViews === "number" ? raw.mobileViews : 0,
        desktopViews: typeof raw.desktopViews === "number" ? raw.desktopViews : 0,
        pages,
      };
    });

    const liveSessions: RawLiveSessionDoc[] = liveSnap.docs.map((d) => {
      const raw = d.data() as Record<string, unknown>;
      return {
        currentPath: typeof raw.currentPath === "string" ? raw.currentPath : "/",
        deviceType: raw.deviceType === "mobile" ? "mobile" : "desktop",
        lastSeenAtMs: typeof raw.lastSeenAtMs === "number" ? raw.lastSeenAtMs : 0,
      };
    });

    const summary = buildTrafficSummary(dailyDocs, liveSessions, daysParam);
    return NextResponse.json({ traffic: summary, warning: null });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to read traffic stats";
    const empty = buildTrafficSummary([], [], daysParam);
    return NextResponse.json({ traffic: empty, warning: message });
  }
}
