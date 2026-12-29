"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function StickyMobileQuoteBar() {
  const pathname = usePathname();

  // Hide on the quote funnel and admin dashboard so it never crowds or overlaps form buttons
  if (pathname === "/quote" || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,31,51,0.12)]">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-navy-900 text-white text-sm font-semibold active:scale-[0.99] transition-transform"
        >
          <Phone className="w-4 h-4 text-maple-500" />
          Call Now
        </a>
        <Link
          href="/quote"
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-maple-600 text-white text-sm font-semibold active:scale-[0.99] transition-transform"
        >
          <FileText className="w-4 h-4" />
          Free Quote
        </Link>
      </div>
    </div>
  );
}
