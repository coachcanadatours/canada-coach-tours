import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LOCATIONS } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";
import { MEDIA } from "@/lib/media";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 pt-16 pb-24 md:pb-12 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          {/* Brand, Subsidiary & Head Office */}
          <div className="lg:col-span-1 space-y-4">
            <Link
              href="/"
              className="inline-block bg-white rounded-xl px-3 py-2 shadow-sm"
            >
              <img
                src={MEDIA.logo}
                alt="Coach Canada Tours — Coast-to-Coast Charter Bus"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 font-medium leading-relaxed">
              {SITE_CONFIG.subsidiaryNotice}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Canada&apos;s trusted private charter bus, luxury motorcoach, and group shuttle
              provider serving Ontario, Quebec, British Columbia &amp; Alberta.
            </p>
            <div className="space-y-2.5 text-sm pt-1">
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
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-maple-500 shrink-0 mt-0.5" />
                <address className="not-italic text-xs leading-relaxed text-slate-400">
                  <strong className="text-slate-200 block">
                    Head Office: {SITE_CONFIG.headquarters.companyName}
                  </strong>
                  {SITE_CONFIG.headquarters.streetAddress}
                  <br />
                  {SITE_CONFIG.headquarters.addressLocality},{" "}
                  {SITE_CONFIG.headquarters.addressRegion}{" "}
                  {SITE_CONFIG.headquarters.postalCode}
                </address>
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
                  Request a Free Quote →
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
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.name} — A subsidiary of{" "}
              {SITE_CONFIG.parentCompany}. All rights reserved.
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-maple-500" />
              CVOR • CTQ • NSC Certified
            </span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              Canada (en-CA / fr-CA)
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
