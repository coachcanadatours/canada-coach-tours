"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Phone,
  Menu,
  X,
  MapPin,
  Bus,
  Briefcase,
  ShieldCheck,
  Globe,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LOCATIONS, PROVINCE_ORDER } from "@/data/locations";
import { MEDIA } from "@/lib/media";

type ActiveMenu = "services" | "fleet" | "locations" | null;

export function Navbar() {
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<ActiveMenu>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const primaryServices = SERVICES.filter((s) => s.navGroup);
  const skiService = SERVICES.find((s) => s.slug === "ski-winter-resort-transfers");

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs"
    >
      {/* Top Canadian Trust Utility Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <span className="inline-flex items-center gap-1.5 font-medium text-white whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-maple-500 shrink-0" />
              <span className="sm:hidden">CVOR &amp; NSC Licensed</span>
              <span className="hidden sm:inline">
                A Subsidiary of {SITE_CONFIG.parentCompany} • CVOR &amp; NSC Licensed
              </span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap">
              <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              Bilingual Service (EN / FR)
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/#recommend-my-fleet"
              onClick={() => setActiveMenu(null)}
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-maple-600/25 hover:bg-maple-600/40 border border-maple-500/50 text-white font-semibold transition-colors"
            >
              <Sparkles className="w-3 h-3 text-maple-400" />
              Recommend My Fleet
            </Link>
            <span className="hidden lg:inline text-slate-400">24/7 Canadian Dispatch</span>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-maple-500 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-maple-500" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Uploaded Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 py-1"
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
            }}
          >
            <img
              src={MEDIA.logo}
              alt="Coach Canada Tours — Coast-to-Coast Charter Bus"
              className="h-11 sm:h-13 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "services" ? null : "services")}
                onMouseEnter={() => setActiveMenu("services")}
                aria-expanded={activeMenu === "services"}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === "services"
                    ? "text-maple-600 bg-slate-50"
                    : "text-slate-700 hover:text-navy-900 hover:bg-slate-50"
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    activeMenu === "services" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>

              {activeMenu === "services" && (
                <div
                  onMouseLeave={() => setActiveMenu(null)}
                  className="absolute left-0 top-full pt-2 w-[560px]"
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-5">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-maple-600" />
                        Charter Bus Services Across Canada
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-semibold text-maple-600 hover:underline inline-flex items-center gap-1"
                      >
                        All Services <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {primaryServices.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          onClick={() => setActiveMenu(null)}
                          className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <div className="text-sm font-semibold text-navy-900 group-hover:text-maple-600 transition-colors">
                            {service.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {service.badgeText}
                          </div>
                        </Link>
                      ))}
                      {skiService && (
                        <Link
                          href={`/services/${skiService.slug}`}
                          onClick={() => setActiveMenu(null)}
                          className="p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <div className="text-sm font-semibold text-navy-900 group-hover:text-maple-600 transition-colors">
                            {skiService.name}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            Whistler, Banff &amp; Mont-Tremblant
                          </div>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Fleet Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "fleet" ? null : "fleet")}
                onMouseEnter={() => setActiveMenu("fleet")}
                aria-expanded={activeMenu === "fleet"}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === "fleet"
                    ? "text-maple-600 bg-slate-50"
                    : "text-slate-700 hover:text-navy-900 hover:bg-slate-50"
                }`}
              >
                Fleet
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    activeMenu === "fleet" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>

              {activeMenu === "fleet" && (
                <div
                  onMouseLeave={() => setActiveMenu(null)}
                  className="absolute left-0 top-full pt-2 w-[420px]"
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-5">
                    <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <Bus className="w-3.5 h-3.5 text-maple-600" />
                        Modern Canadian Coach Fleet
                      </span>
                      <Link
                        href="/fleet"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-semibold text-maple-600 hover:underline inline-flex items-center gap-1"
                      >
                        Compare Fleet <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="space-y-1">
                      {FLEET_VEHICLES.map((vehicle) => (
                        <Link
                          key={vehicle.slug}
                          href={`/fleet/${vehicle.slug}`}
                          onClick={() => setActiveMenu(null)}
                          className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                          <div>
                            <div className="text-sm font-semibold text-navy-900 group-hover:text-maple-600 transition-colors">
                              {vehicle.name}
                            </div>
                            <div className="text-xs text-slate-500">{vehicle.quoteBadge}</div>
                          </div>
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 shrink-0">
                            {vehicle.capacity}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <Link
                        href="/#recommend-my-fleet"
                        onClick={() => setActiveMenu(null)}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-navy-950 hover:bg-navy-900 text-white transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 text-xs font-semibold">
                          <Sparkles className="w-3.5 h-3.5 text-maple-400" />
                          Recommend My Fleet (AI Search)
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-maple-400" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Locations Mega Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === "locations" ? null : "locations")}
                onMouseEnter={() => setActiveMenu("locations")}
                aria-expanded={activeMenu === "locations"}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeMenu === "locations"
                    ? "text-maple-600 bg-slate-50"
                    : "text-slate-700 hover:text-navy-900 hover:bg-slate-50"
                }`}
              >
                Locations
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    activeMenu === "locations" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>

              {activeMenu === "locations" && (
                <div
                  onMouseLeave={() => setActiveMenu(null)}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[680px]"
                >
                  <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-maple-600" />
                        Major Canadian Charter Hubs
                      </span>
                      <Link
                        href="/locations"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-semibold text-maple-600 hover:underline inline-flex items-center gap-1"
                      >
                        All Canadian Locations <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-4 gap-5">
                      {PROVINCE_ORDER.map((province) => {
                        const hubs = LOCATIONS.filter((l) => l.province === province);
                        return (
                          <div key={province}>
                            <div className="text-xs font-bold uppercase tracking-wider text-navy-900 mb-2.5">
                              {province}
                            </div>
                            <ul className="space-y-1.5">
                              {hubs.map((hub) => (
                                <li key={hub.slug}>
                                  <Link
                                    href={`/locations/${hub.slug}`}
                                    onClick={() => setActiveMenu(null)}
                                    className="text-sm text-slate-600 hover:text-maple-600 font-medium block py-0.5 transition-colors"
                                  >
                                    {hub.navLabel}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/routes"
              onClick={() => setActiveMenu(null)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-navy-900 hover:bg-slate-50 transition-colors"
            >
              Popular Routes
            </Link>

            <Link
              href="/blog"
              onClick={() => setActiveMenu(null)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-navy-900 hover:bg-slate-50 transition-colors"
            >
              Travel Guides
            </Link>

            <Link
              href="/about"
              onClick={() => setActiveMenu(null)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-navy-900 hover:bg-slate-50 transition-colors"
            >
              About Us
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/quote"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white text-sm font-semibold shadow-sm transition-all"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-navy-900 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[82vh] overflow-y-auto shadow-lg">
          <div className="px-4 py-4 space-y-2">
            {/* Services Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "services" ? null : "services")
                }
                className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-navy-900"
              >
                Services
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileAccordion === "services" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "services" && (
                <div className="pl-3 pb-2 space-y-1.5">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-slate-600 hover:text-maple-600 font-medium"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Fleet Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === "fleet" ? null : "fleet")}
                className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-navy-900"
              >
                Fleet
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileAccordion === "fleet" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "fleet" && (
                <div className="pl-3 pb-2 space-y-1.5">
                  {FLEET_VEHICLES.map((v) => (
                    <Link
                      key={v.slug}
                      href={`/fleet/${v.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-sm text-slate-600 hover:text-maple-600 font-medium"
                    >
                      {v.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Accordion */}
            <div className="border-b border-slate-100 pb-2">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion(mobileAccordion === "locations" ? null : "locations")
                }
                className="w-full flex items-center justify-between py-2.5 text-base font-semibold text-navy-900"
              >
                Locations
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileAccordion === "locations" ? "rotate-180 text-maple-600" : ""
                  }`}
                />
              </button>
              {mobileAccordion === "locations" && (
                <div className="pl-3 pb-2 space-y-3">
                  {PROVINCE_ORDER.map((prov) => (
                    <div key={prov}>
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {prov}
                      </div>
                      <div className="space-y-1 pl-2">
                        {LOCATIONS.filter((l) => l.province === prov).map((hub) => (
                          <Link
                            key={hub.slug}
                            href={`/locations/${hub.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="block py-1 text-sm text-slate-600 hover:text-maple-600 font-medium"
                          >
                            {hub.navLabel}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/routes"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-semibold text-navy-900 border-b border-slate-100"
            >
              Popular Routes
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-semibold text-navy-900 border-b border-slate-100"
            >
              Blog &amp; Travel Guides
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-base font-semibold text-navy-900 border-b border-slate-100"
            >
              About Us (Safety, Bilingual Drivers &amp; FAQs)
            </Link>

            <div className="pt-3 flex flex-col gap-2.5">
              <Link
                href="/#recommend-my-fleet"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 rounded-xl bg-navy-900 text-white text-center font-semibold inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-maple-400" />
                Recommend My Fleet (AI Search)
              </Link>
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 rounded-xl bg-maple-600 text-white text-center font-semibold shadow-sm"
              >
                Get a Free Quote
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full py-3 rounded-xl border border-slate-300 text-navy-900 text-center font-semibold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-maple-600" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
