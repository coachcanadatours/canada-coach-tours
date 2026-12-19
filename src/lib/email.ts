import { Resend } from "resend";
import { SITE_CONFIG } from "@/data/site";

export interface EnquiryEmailPayload {
  referenceNumber: string;
  tripType: string;
  tripMode: "roundtrip" | "oneway" | "multiday";
  pickup: string;
  destination: string;
  departureDate: string;
  returnDate: string | null;
  passengers: number;
  vehicleName: string;
  estimatedCoaches: number;
  amenities: string[];
  fullName: string;
  organization: string | null;
  email: string;
  phone: string;
  notes: string | null;
  submittedDate: string;
}

export interface EmailDispatchResult {
  configured: boolean;
  adminSent: boolean;
  customerSent: boolean;
  usedFallbackSender: boolean;
  ccRecipients: string[];
  error?: string;
}

export interface WebsiteEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
  extraCc?: string[];
  includeDefaultCc?: boolean;
  allowDirectCcFallback?: boolean;
}

export interface WebsiteEmailResult {
  sent: boolean;
  usedFallbackSender: boolean;
  ccRecipients: string[];
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatTripMode(mode: EnquiryEmailPayload["tripMode"]): string {
  if (mode === "oneway") return "One-Way Charter";
  if (mode === "multiday") return "Multi-Day Tour";
  return "Round-Trip Charter";
}

export function getWebsiteCcEmails(excludeEmails: string[] = [], extraCc: string[] = []): string[] {
  const envCc = process.env.RESEND_CC_EMAILS?.split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  const baseCc = envCc && envCc.length > 0 ? envCc : [...SITE_CONFIG.notificationCcEmails];
  const excluded = new Set(excludeEmails.map((e) => e.trim().toLowerCase()));
  const seen = new Set<string>();
  const result: string[] = [];

  for (const email of [...baseCc, ...extraCc]) {
    const clean = email.trim();
    const key = clean.toLowerCase();
    if (!clean || excluded.has(key) || seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }

  return result;
}

/**
 * Shared Resend sender for all website email forms.
 * Always CCs remaxelite2023@gmail.com and acmrickaaz@gmail.com (or RESEND_CC_EMAILS).
 */
export async function sendWebsiteEmail(
  options: WebsiteEmailOptions
): Promise<WebsiteEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toList = Array.isArray(options.to) ? options.to : [options.to];
  const includeDefaultCc = options.includeDefaultCc !== false;
  const ccRecipients = includeDefaultCc
    ? getWebsiteCcEmails(toList, options.extraCc)
    : (options.extraCc ?? []).filter((e) => e.trim().length > 0);

  if (!apiKey) {
    return {
      sent: false,
      usedFallbackSender: false,
      ccRecipients,
      error: "RESEND_API_KEY is not configured",
    };
  }

  const resend = new Resend(apiKey);
  const configuredFrom =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `Coach Canada Tours <${SITE_CONFIG.email}>`;
  const fallbackFrom = "Coach Canada Tours <onboarding@resend.dev>";

  try {
    const primary = await resend.emails.send({
      from: configuredFrom,
      to: toList,
      ...(ccRecipients.length > 0 ? { cc: ccRecipients } : {}),
      ...(options.replyTo ? { replyTo: options.replyTo } : {}),
      subject: options.subject,
      html: options.html,
    });

    if (!primary.error) {
      return { sent: true, usedFallbackSender: false, ccRecipients };
    }

    if (configuredFrom !== fallbackFrom) {
      const fallback = await resend.emails.send({
        from: fallbackFrom,
        to: toList,
        ...(ccRecipients.length > 0 ? { cc: ccRecipients } : {}),
        ...(options.replyTo ? { replyTo: options.replyTo } : {}),
        subject: options.subject,
        html: options.html,
      });

      if (!fallback.error) {
        return { sent: true, usedFallbackSender: true, ccRecipients };
      }

      // If Resend is still in sandbox/unverified-domain mode, deliver directly to any allowed CC inbox
      if (options.allowDirectCcFallback) {
        for (const ccEmail of ccRecipients) {
          const directFallback = await resend.emails.send({
            from: fallbackFrom,
            to: [ccEmail],
            ...(options.replyTo ? { replyTo: options.replyTo } : {}),
            subject: options.subject,
            html: options.html,
          });
          if (!directFallback.error) {
            return {
              sent: true,
              usedFallbackSender: true,
              ccRecipients: [ccEmail],
              error: fallback.error.message,
            };
          }
        }
      }

      return {
        sent: false,
        usedFallbackSender: true,
        ccRecipients,
        error: fallback.error.message,
      };
    }

    return {
      sent: false,
      usedFallbackSender: false,
      ccRecipients,
      error: primary.error.message,
    };
  } catch (err) {
    return {
      sent: false,
      usedFallbackSender: false,
      ccRecipients,
      error: err instanceof Error ? err.message : "Failed to send Resend email",
    };
  }
}

function buildAdminHtml(data: EnquiryEmailPayload): string {
  const safe = {
    ref: escapeHtml(data.referenceNumber),
    tripType: escapeHtml(data.tripType),
    tripMode: escapeHtml(formatTripMode(data.tripMode)),
    pickup: escapeHtml(data.pickup),
    destination: escapeHtml(data.destination),
    departureDate: escapeHtml(data.departureDate || "Flexible / TBD"),
    returnDate: escapeHtml(data.returnDate || "N/A"),
    vehicleName: escapeHtml(data.vehicleName),
    amenities:
      data.amenities.length > 0 ? escapeHtml(data.amenities.join(", ")) : "Standard coach amenities",
    fullName: escapeHtml(data.fullName),
    organization: escapeHtml(data.organization || "—"),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    notes: data.notes ? escapeHtml(data.notes).replace(/\n/g, "<br/>") : "None provided",
    submittedDate: escapeHtml(data.submittedDate),
  };

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0a1931; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #fda4af; font-weight: 700;">
          New Charter Bus Quote Enquiry
        </p>
        <h1 style="margin: 0; font-size: 22px; font-weight: 800;">
          ${safe.ref} &mdash; ${safe.pickup} to ${safe.destination}
        </h1>
        <p style="margin: 8px 0 0; font-size: 13px; color: #cbd5e1;">
          Submitted ${safe.submittedDate} &bull; ${data.passengers} passengers &bull; ${data.estimatedCoaches} &times; ${safe.vehicleName}
        </p>
      </div>

      <div style="padding: 24px 28px;">
        <h2 style="margin: 0 0 12px; font-size: 15px; color: #0a1931; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
          Contact Information
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 160px;">Full Name</td><td style="padding: 6px 0; font-weight: 600;">${safe.fullName}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Organization</td><td style="padding: 6px 0;">${safe.organization}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safe.email}" style="color: #c8102e;">${safe.email}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Phone</td><td style="padding: 6px 0;"><a href="tel:${safe.phone}" style="color: #0a1931; font-weight: 600;">${safe.phone}</a></td></tr>
        </table>

        <h2 style="margin: 0 0 12px; font-size: 15px; color: #0a1931; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">
          Trip &amp; Fleet Details
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 160px;">Service Type</td><td style="padding: 6px 0; font-weight: 600;">${safe.tripType}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Trip Format</td><td style="padding: 6px 0;">${safe.tripMode}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Pickup</td><td style="padding: 6px 0;">${safe.pickup}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Destination</td><td style="padding: 6px 0;">${safe.destination}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Departure Date</td><td style="padding: 6px 0;">${safe.departureDate}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Return Date</td><td style="padding: 6px 0;">${safe.returnDate}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Group Size</td><td style="padding: 6px 0; font-weight: 600;">${data.passengers} passengers</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Selected Fleet</td><td style="padding: 6px 0; font-weight: 600;">${data.estimatedCoaches} &times; ${safe.vehicleName}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Amenities</td><td style="padding: 6px 0;">${safe.amenities}</td></tr>
        </table>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; margin-bottom: 22px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b;">
            Itinerary Notes &amp; Gear
          </p>
          <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #1e293b;">${safe.notes}</p>
        </div>

        <a href="${SITE_CONFIG.domain}/admin" style="display: inline-block; background: #c8102e; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 12px 20px; border-radius: 8px;">
          Open Daily Enquiries Dashboard &rarr;
        </a>
      </div>

      <div style="background: #f1f5f9; padding: 14px 28px; font-size: 12px; color: #64748b;">
        ${escapeHtml(SITE_CONFIG.subsidiaryNotice)} &bull; ${escapeHtml(SITE_CONFIG.headquarters.streetAddress)}, ${escapeHtml(SITE_CONFIG.headquarters.addressLocality)}, ${escapeHtml(SITE_CONFIG.headquarters.addressRegion)} ${escapeHtml(SITE_CONFIG.headquarters.postalCode)}
      </div>
    </div>
  `;
}

function buildCustomerHtml(data: EnquiryEmailPayload): string {
  const safe = {
    ref: escapeHtml(data.referenceNumber),
    fullName: escapeHtml(data.fullName),
    tripType: escapeHtml(data.tripType),
    pickup: escapeHtml(data.pickup),
    destination: escapeHtml(data.destination),
    departureDate: escapeHtml(data.departureDate || "Flexible / TBD"),
    vehicleName: escapeHtml(data.vehicleName),
  };

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: #0a1931; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #fda4af; font-weight: 700;">
          Coach Canada Tours &bull; Charter Quote Received
        </p>
        <h1 style="margin: 0; font-size: 22px; font-weight: 800;">
          Thank you, ${safe.fullName}
        </h1>
        <p style="margin: 8px 0 0; font-size: 14px; color: #cbd5e1;">
          Reference Number: <strong style="color: #ffffff;">${safe.ref}</strong>
        </p>
      </div>

      <div style="padding: 24px 28px; font-size: 14px; line-height: 1.6; color: #1e293b;">
        <p style="margin: 0 0 16px;">
          We have received your Canadian charter bus enquiry. Our dispatch specialists are reviewing vehicle availability and preparing your tailored custom quote.
        </p>

        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px 18px; margin-bottom: 20px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #64748b;">
            Your Itinerary Summary
          </p>
          <p style="margin: 4px 0;"><strong>Service:</strong> ${safe.tripType}</p>
          <p style="margin: 4px 0;"><strong>Route:</strong> ${safe.pickup} &rarr; ${safe.destination}</p>
          <p style="margin: 4px 0;"><strong>Departure Date:</strong> ${safe.departureDate}</p>
          <p style="margin: 4px 0;"><strong>Group &amp; Fleet:</strong> ${data.passengers} passengers &bull; ${data.estimatedCoaches} &times; ${safe.vehicleName}</p>
        </div>

        <p style="margin: 0 0 18px;">
          Need immediate assistance or travelling within 48 hours? Call our 24/7 Canadian dispatch desk directly at
          <a href="${SITE_CONFIG.phoneHref}" style="color: #c8102e; font-weight: 700; text-decoration: none;">${SITE_CONFIG.phoneDisplay}</a>
          and mention reference <strong>${safe.ref}</strong>.
        </p>

        <p style="margin: 0; font-size: 13px; color: #475569;">
          Warm regards,<br/>
          <strong>Coach Canada Tours Dispatch Team</strong><br/>
          ${escapeHtml(SITE_CONFIG.subsidiaryNotice)}
        </p>
      </div>

      <div style="background: #f1f5f9; padding: 14px 28px; font-size: 12px; color: #64748b;">
        Head Office: ${escapeHtml(SITE_CONFIG.headquarters.companyName)}, ${escapeHtml(SITE_CONFIG.headquarters.streetAddress)}, ${escapeHtml(SITE_CONFIG.headquarters.addressLocality)}, ${escapeHtml(SITE_CONFIG.headquarters.addressRegion)} ${escapeHtml(SITE_CONFIG.headquarters.postalCode)} &bull; ${SITE_CONFIG.phoneDisplay}
      </div>
    </div>
  `;
}

export async function sendEnquiryEmails(
  data: EnquiryEmailPayload
): Promise<EmailDispatchResult> {
  if (!process.env.RESEND_API_KEY?.trim()) {
    return {
      configured: false,
      adminSent: false,
      customerSent: false,
      usedFallbackSender: false,
      ccRecipients: getWebsiteCcEmails(),
      error: "RESEND_API_KEY is not configured",
    };
  }

  const dispatchTo = process.env.RESEND_TO_EMAIL?.trim() || SITE_CONFIG.email;
  const adminSubject = `[${data.referenceNumber}] New Charter Quote: ${data.pickup} → ${data.destination} (${data.passengers} pax)`;
  const customerSubject = `Your Charter Quote Request (${data.referenceNumber}) — Coach Canada Tours`;

  const [adminResult, customerResult] = await Promise.all([
    sendWebsiteEmail({
      to: dispatchTo,
      replyTo: data.email,
      subject: adminSubject,
      html: buildAdminHtml(data),
      includeDefaultCc: true,
      allowDirectCcFallback: true,
    }),
    sendWebsiteEmail({
      to: data.email,
      replyTo: dispatchTo,
      subject: customerSubject,
      html: buildCustomerHtml(data),
      includeDefaultCc: false,
      allowDirectCcFallback: false,
    }),
  ]);

  return {
    configured: true,
    adminSent: adminResult.sent,
    customerSent: customerResult.sent,
    usedFallbackSender:
      adminResult.usedFallbackSender || customerResult.usedFallbackSender,
    ccRecipients: adminResult.ccRecipients,
    error: adminResult.error ?? customerResult.error,
  };
}
