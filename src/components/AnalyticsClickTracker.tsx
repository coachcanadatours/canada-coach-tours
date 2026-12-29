"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsClickTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackEvent("phone_click", {
          phone_number: href.replace("tel:", ""),
          link_text: (anchor.textContent || "").trim().slice(0, 60),
        });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", {
          email_address: href.replace("mailto:", ""),
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
