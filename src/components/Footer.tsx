import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LOCATIONS } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          {/* Brand & Canadian Contact */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-5 h-5" fill="none" aria-hidden="true">
                  <path
                    d="M16 4L18.4 10.6L22.8 8.8L21.3 13.8L26.5 14.5L22.5 17.8L23.7 20.6L17.4 19.8L17.4 27H14.6L14.6 19.8L8.3 20.6L9.5 17.8L5.5 14.5L10.7 13.8L9.2 8.8L13.6 10.6L16 4Z"
                    fill="#C8102E"
                  />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-white">
                Coach Canada <span className="text-maple-500">Tours</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Canada&apos;s trusted private charter bus, luxury motorcoach, and group shuttle provider.
              Serving Ontario, Quebec, British Columbia &amp; Alberta with licensed carriers and
              transparent CAD pricing.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2 text-white font-semibold hover:text-maple-500 transition-colors"
              >
                <Phone className="w-4 h-4 text-maple-500 shrink-0" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-maple-500 shrink-0" />
                {SITE_CONFIG.email}
              </a>
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-4 h-4 text-maple-500 shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.headquarters.streetAddress}, {SITE_CONFIG.headquarters.addressLocality},{" "}
                  {SITE_CONFIG.headquarters.addressRegion} {SITE_CONFIG.headquarters.postalCode}
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Charter Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fleet */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Coach Fleet
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FLEET_VEHICLES.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/fleet/${v.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {v.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/quote"
                  className="text-maple-500 hover:text-maple-400 font-semibold transition-colors"
                >
                  Request a Free CAD Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Canadian Hubs */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Canadian Locations
            </h3>
            <ul className="space-y-2 text-sm">
              {LOCATIONS.map((hub) => (
                <li key={hub.slug}>
                  <Link
                    href={`/locations/${hub.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {hub.navLabel}, {hub.provinceCode}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Routes & Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Popular Routes &amp; Guides
            </h3>
            <ul className="space-y-2.5 text-sm">
              {POPULAR_ROUTES.slice(0, 4).map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/routes/${route.slug}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {route.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-navy-800">
                <Link href="/blog" className="text-slate-300 hover:text-white font-medium">
                  Canadian Travel Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 hover:text-white font-medium">
                  Safety, Bilingual Drivers &amp; FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Localization Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.legalName} All rights reserved.</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-maple-500" />
              CVOR • CTQ • NSC Certified
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              Canada (en-CA / fr-CA) • Prices in CAD
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
            <Link href="/about#safety" className="hover:text-white transition-colors">
              Safety Compliance
            </Link>
            <Link href="/about#faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
