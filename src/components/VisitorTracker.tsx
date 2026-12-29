"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "cct_visitor_sid";
const LAST_DATE_KEY = "cct_visitor_last_date";
const HEARTBEAT_MS = 35_000;

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,80}$/.test(existing)) {
      return existing;
    }
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID().replace(/-/g, "")
        : `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  }
}

function getTorontoTodayString(): string {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Toronto",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === "year")?.value ?? "2026";
    const m = parts.find((p) => p.type === "month")?.value ?? "01";
    const d = parts.find((p) => p.type === "day")?.value ?? "01";
    return `${y}-${m}-${d}`;
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function checkIsNewDailyVisitor(): boolean {
  try {
    const today = getTorontoTodayString();
    const last = window.localStorage.getItem(LAST_DATE_KEY);
    if (last === today) return false;
    window.localStorage.setItem(LAST_DATE_KEY, today);
    return true;
  } catch {
    return false;
  }
}

function detectDeviceType(): "mobile" | "desktop" {
  if (typeof window === "undefined") return "desktop";
  return window.innerWidth < 768 ? "mobile" : "desktop";
}

function getExternalReferrer(): string | null {
  try {
    if (!document.referrer) return null;
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return null;
    return refUrl.hostname.slice(0, 120);
  } catch {
    return null;
  }
}

export function VisitorTracker() {
  const pathname = usePathname();
  const pathRef = useRef(pathname || "/");
  pathRef.current = pathname || "/";

  useEffect(() => {
    const currentPath = pathname || "/";
    if (currentPath.startsWith("/admin")) return;

    const sessionId = getOrCreateSessionId();
    const isNewDailyVisitor = checkIsNewDailyVisitor();

    const sendPing = (isPageView: boolean, newDaily: boolean) => {
      if (document.visibilityState === "hidden" && !isPageView) return;
      void fetch("/api/traffic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          sessionId,
          path: pathRef.current,
          isPageView,
          isNewDailyVisitor: newDaily,
          deviceType: detectDeviceType(),
          referrer: isPageView ? getExternalReferrer() : null,
        }),
      }).catch(() => {
        // Silent fail so visitor browsing is never interrupted
      });
    };

    // Record this page view immediately
    sendPing(true, isNewDailyVisitor);

    // Keep live presence active while tab is open and visible
    const interval = window.setInterval(() => {
      sendPing(false, false);
    }, HEARTBEAT_MS);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        sendPing(false, false);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [pathname]);

  return null;
}
