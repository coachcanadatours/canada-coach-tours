import { NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { z } from "zod";
import { db } from "@/lib/firebase";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  computeDailyEnquiryStats,
  getTorontoDateKey,
  type EnquiryRecord,
  type EnquiryStatus,
} from "@/lib/enquiries";
import { sendEnquiryEmails } from "@/lib/email";

const CreateEnquirySchema = z.object({
  tripType: z.string().trim().min(1).max(160),
  tripMode: z.enum(["roundtrip", "oneway", "multiday"]).default("roundtrip"),
  pickup: z.string().trim().min(1).max(200),
  destination: z.string().trim().min(1).max(200),
  departureDate: z.string().trim().max(40).default(""),
  returnDate: z.string().trim().max(40).nullable().optional(),
  passengers: z.number().int().min(1).max(5000),
  vehicleSlug: z.string().trim().max(120).default("56-passenger-luxury-motorcoach"),
  vehicleName: z.string().trim().max(160).default("56-Passenger Luxury Motorcoach"),
  estimatedCoaches: z.number().int().min(1).max(200).default(1),
  amenities: z.array(z.string().max(60)).max(20).default([]),
  fullName: z.string().trim().min(1).max(140),
  organization: z.string().trim().max(160).nullable().optional(),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(5).max(60),
  notes: z.string().trim().max(2000).nullable().optional(),
});

const UpdateStatusSchema = z.object({
  id: z.string().trim().min(1).max(128),
  status: z.enum(["new", "contacted", "quoted", "booked"]),
});

function extractCreatedIso(data: Record<string, unknown>): string {
  if (typeof data.createdAtIso === "string" && data.createdAtIso.length > 0) {
    return data.createdAtIso;
  }
  const ts = data.createdAt as { toDate?: () => Date; seconds?: number } | undefined;
  if (ts && typeof ts.toDate === "function") {
    return ts.toDate().toISOString();
  }
  if (ts && typeof ts.seconds === "number") {
    return new Date(ts.seconds * 1000).toISOString();
  }
  return new Date().toISOString();
}

export async function POST(req: Request) {
  const startedAt = performance.now();

  try {
    const body = await req.json().catch(() => null);
    const parsed = CreateEnquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      const fieldName = firstIssue?.path?.[0] ? String(firstIssue.path[0]) : "required field";
      metric("enquiries.submitted", 1, { outcome: "invalid_input" });
      return NextResponse.json(
        {
          error: `Please check your ${fieldName} and try again (or call (416) 444-3000).`,
        },
        { status: 400 }
      );
    }

    const now = new Date();
    const submittedDate = getTorontoDateKey(now);
    const createdAtIso = now.toISOString();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const referenceNumber = `CCT-${now.getUTCFullYear()}-${randomCode}`;

    const recordPayload = {
      referenceNumber,
      tripType: parsed.data.tripType,
      tripMode: parsed.data.tripMode,
      pickup: parsed.data.pickup,
      destination: parsed.data.destination,
      departureDate: parsed.data.departureDate,
      returnDate: parsed.data.tripMode === "oneway" ? null : parsed.data.returnDate || null,
      passengers: parsed.data.passengers,
      vehicleSlug: parsed.data.vehicleSlug,
      vehicleName: parsed.data.vehicleName,
      estimatedCoaches: parsed.data.estimatedCoaches,
      amenities: parsed.data.amenities,
      fullName: parsed.data.fullName,
      organization: parsed.data.organization || null,
      email: parsed.data.email,
      phone: parsed.data.phone,
      notes: parsed.data.notes || null,
      status: "new" as EnquiryStatus,
      submittedDate,
      createdAtIso,
      source: "coachcanadatours.ca",
      createdAt: serverTimestamp(),
    };

    let docId: string | null = null;
    let persistedToFirestore = false;

    try {
      const ref = await Promise.race([
        addDoc(collection(db, "quoteRequests"), recordPayload),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Firestore write timeout")), 6000)
        ),
      ]);
      docId = ref.id;
      persistedToFirestore = true;
    } catch {
      persistedToFirestore = false;
    }

    let emailNotifications = {
      configured: false,
      adminSent: false,
      customerSent: false,
    };

    try {
      const emailResult = await Promise.race([
        sendEnquiryEmails({
          referenceNumber,
          tripType: parsed.data.tripType,
          tripMode: parsed.data.tripMode,
          pickup: parsed.data.pickup,
          destination: parsed.data.destination,
          departureDate: parsed.data.departureDate,
          returnDate: parsed.data.tripMode === "oneway" ? null : parsed.data.returnDate || null,
          passengers: parsed.data.passengers,
          vehicleName: parsed.data.vehicleName,
          estimatedCoaches: parsed.data.estimatedCoaches,
          amenities: parsed.data.amenities,
          fullName: parsed.data.fullName,
          organization: parsed.data.organization || null,
          email: parsed.data.email,
          phone: parsed.data.phone,
          notes: parsed.data.notes || null,
          submittedDate,
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("Resend email timeout")), 6000)
        ),
      ]);

      emailNotifications = {
        configured: emailResult.configured,
        adminSent: emailResult.adminSent,
        customerSent: emailResult.customerSent,
      };

      metric("enquiries.email_sent", 1, {
        admin_sent: String(emailResult.adminSent),
        customer_sent: String(emailResult.customerSent),
        fallback_sender: String(emailResult.usedFallbackSender),
      });
    } catch {
      metric("enquiries.email_sent", 1, {
        admin_sent: "false",
        customer_sent: "false",
        fallback_sender: "false",
      });
    }

    metric("enquiries.submitted", 1, {
      outcome: persistedToFirestore ? "persisted" : "fallback_accepted",
      trip_type: parsed.data.tripType.slice(0, 40),
    });
    metric("enquiries.duration_ms", performance.now() - startedAt, { method: "POST" });

    return NextResponse.json({
      ok: true,
      id: docId,
      referenceNumber,
      submittedDate,
      persistedToFirestore,
      emailNotifications,
    });
  } catch {
    metric("enquiries.submitted", 1, { outcome: "error" });
    metric("enquiries.duration_ms", performance.now() - startedAt, { method: "POST" });
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please call (416) 444-3000." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  const startedAt = performance.now();

  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const daysParam = Number(url.searchParams.get("days")) || 14;

  try {
    const snap = await Promise.race([
      getDocs(collection(db, "quoteRequests")),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Firestore read timeout")), 8000)
      ),
    ]);

    const enquiries: EnquiryRecord[] = snap.docs
      .map((d) => {
        const raw = d.data() as Record<string, unknown>;
        const createdAtIso = extractCreatedIso(raw);
        const submittedDate =
          typeof raw.submittedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.submittedDate)
            ? raw.submittedDate
            : getTorontoDateKey(new Date(createdAtIso));

        const statusRaw = raw.status;
        const status: EnquiryStatus =
          statusRaw === "contacted" || statusRaw === "quoted" || statusRaw === "booked"
            ? statusRaw
            : "new";

        const tripMode: EnquiryRecord["tripMode"] =
          raw.tripMode === "oneway" || raw.tripMode === "multiday"
            ? raw.tripMode
            : "roundtrip";

        return {
          id: d.id,
          referenceNumber:
            typeof raw.referenceNumber === "string" ? raw.referenceNumber : d.id.slice(0, 10),
          tripType: typeof raw.tripType === "string" ? raw.tripType : "Charter Enquiry",
          tripMode,
          pickup: typeof raw.pickup === "string" ? raw.pickup : "",
          destination: typeof raw.destination === "string" ? raw.destination : "",
          departureDate: typeof raw.departureDate === "string" ? raw.departureDate : "",
          returnDate: typeof raw.returnDate === "string" ? raw.returnDate : null,
          passengers: typeof raw.passengers === "number" ? raw.passengers : 0,
          vehicleSlug: typeof raw.vehicleSlug === "string" ? raw.vehicleSlug : "",
          vehicleName: typeof raw.vehicleName === "string" ? raw.vehicleName : "",
          estimatedCoaches: typeof raw.estimatedCoaches === "number" ? raw.estimatedCoaches : 1,
          amenities: Array.isArray(raw.amenities)
            ? raw.amenities.filter((x): x is string => typeof x === "string")
            : [],
          fullName: typeof raw.fullName === "string" ? raw.fullName : "Guest",
          organization: typeof raw.organization === "string" ? raw.organization : null,
          email: typeof raw.email === "string" ? raw.email : "",
          phone: typeof raw.phone === "string" ? raw.phone : "",
          notes: typeof raw.notes === "string" ? raw.notes : null,
          status,
          submittedDate,
          createdAtIso,
          source: typeof raw.source === "string" ? raw.source : "coachcanadatours.ca",
        };
      })
      .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));

    const stats = computeDailyEnquiryStats(enquiries, daysParam);

    metric("enquiries.dashboard_fetch", 1, { outcome: "success" });
    metric("enquiries.duration_ms", performance.now() - startedAt, { method: "GET" });

    return NextResponse.json({
      enquiries,
      stats,
      firestoreWarning: null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to read Firestore";
    const emptyStats = computeDailyEnquiryStats([], daysParam);
    metric("enquiries.dashboard_fetch", 1, { outcome: "firestore_error" });
    metric("enquiries.duration_ms", performance.now() - startedAt, { method: "GET" });

    return NextResponse.json({
      enquiries: [],
      stats: emptyStats,
      firestoreWarning: message,
    });
  }
}

export async function PATCH(req: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = UpdateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status update payload." }, { status: 400 });
  }

  try {
    await updateDoc(doc(db, "quoteRequests", parsed.data.id), {
      status: parsed.data.status,
      updatedAtIso: new Date().toISOString(),
    });
    metric("enquiries.status_updated", 1, { status: parsed.data.status });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update status";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
