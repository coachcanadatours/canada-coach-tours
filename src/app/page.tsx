import Link from "next/link";
import {
  ShieldCheck,
  Star,
  MapPin,
  ArrowRight,
  Phone,
  CheckCircle2,
  Clock,
  Route,
  BookOpen,
  Globe,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { LOCATIONS, PROVINCE_ORDER } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";
import { BLOG_POSTS } from "@/data/blog";
import { MEDIA } from "@/lib/media";
import { QuickQuoteHeroForm } from "@/components/QuickQuoteHeroForm";
import { AiVehicleRecommender } from "@/components/AiVehicleRecommender";
import { InteractiveFleetGrid } from "@/components/InteractiveFleetGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
  buildWebSiteSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Charter Bus Rental Canada With Driver | Coach Canada Tours",
  description:
    "Rent a private charter bus with driver across Canada. 14–56 passenger motorcoaches, minibuses & Sprinters in Toronto, Montreal, Vancouver, Calgary & Ottawa.",
  path: "/",
  keywords: [
    "coach bus hire Canada",
    "charter bus rental with driver Canada",
    "private bus charter Canada",
    "Coach Canada Tours",
    "Canada Tours Coach LTD",
    "charter bus Toronto Montreal Vancouver Calgary",
  ],
});

export default function HomePage() {
  const schemas = [
    buildWebSiteSchema(),
    buildServiceSchema({
      name: "Private Charter Bus & Motorcoach Rental Canada",
      description:
        "Nationwide Canadian charter bus rental with professional licensed drivers for corporate events, weddings, school trips, hockey teams, airport transfers, and multi-day sightseeing tours.",
      urlPath: "/",
    }),
    buildFaqSchema(SITE_CONFIG.homepageFaqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* HERO BANNER WITH QUICK QUOTE FORM */}
      <section className="relative bg-navy-950 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={MEDIA.heroMotorcoach}
            alt="Luxury 56-passenger Coach Canada Tours motorcoach cruising through Banff National Park in the Canadian Rockies"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-white space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-xs sm:text-sm font-medium text-slate-100">
                <span className="w-2 h-2 rounded-full bg-maple-500 animate-pulse" />
                A Subsidiary of {SITE_CONFIG.parentCompany} • Coast-to-Coast Charter Network
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-tight text-white">
                Private Charter Bus Rental With Driver{" "}
                <span className="text-maple-500">Across Canada</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
                From executive conferences at the Metro Toronto Convention Centre and Palais des
                congrès de Montréal to Banff ski retreats, Niagara winery weddings, and OHL hockey
                road trips—travel together in CVOR &amp; NSC licensed luxury motorcoaches backed by{" "}
                {SITE_CONFIG.parentCompany}.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-200 pt-1">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  14 to 56+ Passenger Modern Fleet
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Bilingual EN / FR Drivers Available
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Tailored Custom Quotes — Zero Obligation
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#recommend-my-fleet"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-maple-600/20 hover:bg-maple-600/30 border border-maple-500/60 text-white font-semibold text-sm transition-all shadow-sm"
                >
                  <Sparkles className="w-4 h-4 text-maple-400" />
                  <span>Recommend My Fleet</span>
                  <span className="px-2 py-0.5 rounded-full bg-maple-600 text-[10px] font-bold uppercase tracking-wider text-white">
                    AI Search
                  </span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-maple-500" />
                  Speak With Dispatch: {SITE_CONFIG.phoneDisplay}
                </a>
                <div className="inline-flex items-center gap-2 text-sm text-slate-200">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold text-white">{SITE_CONFIG.rating.value}/5</span>
                  <span className="text-slate-300">({SITE_CONFIG.rating.count} reviews)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuickQuoteHeroForm />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-navy-900 border-y border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {SITE_CONFIG.trustStats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE FLEET SHOWCASE */}
      <section className="py-16 sm:py-22 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
              Modern Canadian Coach Fleet
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
              Choose the Right Charter Bus for Your Group Size
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Every coach is winterized for Canadian highways, thoroughly sanitized, and backed by
              comprehensive commercial liability insurance.
            </p>
          </div>

          <div className="mb-12">
            <AiVehicleRecommender />
          </div>

          <InteractiveFleetGrid />
        </div>
      </section>

      {/* CHARTER SERVICES GRID */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
                Tailored Group Solutions
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
                Charter Bus Services Built for Every Canadian Event
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maple-600 hover:text-maple-700"
            >
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-maple-600/50 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-40 overflow-hidden bg-slate-100 relative">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-navy-950/85 text-white text-[11px] font-semibold">
                    {service.badgeText}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-lg text-navy-900 group-hover:text-maple-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3 flex-1">
                    {service.heroSubheadline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-navy-900 group-hover:text-maple-600">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COAST-TO-COAST CANADIAN LOCATIONS SILO */}
      <section className="py-16 sm:py-22 bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-maple-500">
                Coast-to-Coast Local Expertise
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-2">
                Charter Bus Hubs Across Ontario, Quebec, BC &amp; Alberta
              </h2>
              <p className="text-slate-300 mt-3">
                Local drivers who know every Canadian airport bus bay (YYZ, YUL, YVR, YYC, YOW),
                downtown convention centre, and mountain pass.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-maple-500 transition-colors"
            >
              View All Locations <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROVINCE_ORDER.map((province) => {
              const hubs = LOCATIONS.filter((l) => l.province === province);
              return (
                <div
                  key={province}
                  className="rounded-2xl bg-navy-900/90 border border-navy-800 p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-navy-800">
                    <h3 className="font-display font-bold text-xl text-white">{province}</h3>
                    <MapPin className="w-5 h-5 text-maple-500" />
                  </div>
                  <ul className="space-y-3 flex-1">
                    {hubs.map((hub) => (
                      <li key={hub.slug}>
                        <Link
                          href={`/locations/${hub.slug}`}
                          className="group flex items-center justify-between py-1 text-slate-200 hover:text-white transition-colors"
                        >
                          <div>
                            <div className="font-semibold text-sm group-hover:text-maple-500 transition-colors">
                              {hub.navLabel} Charter Bus
                            </div>
                            <div className="text-xs text-slate-400">
                              {hub.airportCodes[0]} • {hub.hubBadge}
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-maple-500 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POPULAR INTERCITY ROUTES */}
      <section className="py-16 sm:py-22 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
                Top Intercity Corridors
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
                Canada&apos;s Most Popular Private Charter Bus Routes
              </h2>
            </div>
            <Link
              href="/routes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maple-600 hover:text-maple-700"
            >
              See All Routes <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_ROUTES.slice(0, 4).map((route) => (
              <Link
                key={route.slug}
                href={`/routes/${route.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all flex flex-col"
              >
                <div className="h-44 relative overflow-hidden">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-semibold">
                    <span className="inline-flex items-center gap-1">
                      <Route className="w-3.5 h-3.5 text-maple-500" />
                      {route.distanceKm} km
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-sky-300" />
                      {route.estimatedDuration.split("–")[0].trim()}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-lg text-navy-900 group-hover:text-maple-600 transition-colors">
                    {route.title}
                  </h3>
                  <p className="text-xs font-semibold text-maple-600 mt-2">
                    {route.corridorTag}
                  </p>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">
                    {route.heroSubheadline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CANADIAN TESTIMONIALS */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
              Verified Canadian Planners &amp; Team Managers
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
              Trusted by Event Organizers From Toronto to Vancouver
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-200 bg-sand-50/60 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex text-amber-500">
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600">
                      {t.city}
                    </span>
                  </div>
                  <blockquote className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-sm text-navy-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                  <span className="text-xs font-semibold text-maple-600">{t.service}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG / CANADIAN TRAVEL GUIDES */}
      <section className="py-16 sm:py-22 bg-sand-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
                Canadian Group Travel Hub
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
                2026 Charter Planning Guides, Winter Safety &amp; Route Itineraries
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-maple-600 hover:text-maple-700"
            >
              Read All 10 Travel Guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-semibold text-maple-600 mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    {post.category}
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900 hover:text-maple-600 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-sm text-slate-600 mt-2.5 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span>{post.readingTime}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-navy-900 hover:text-maple-600"
                    >
                      Read Guide →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION WITH SCHEMA */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
              Frequently Asked Questions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy-900 mt-2">
              Charter Bus Rental in Canada: Everything You Need to Know
            </h2>
          </div>

          <FaqAccordion faqs={SITE_CONFIG.homepageFaqs} />

          {/* Bottom Conversion Banner */}
          <div className="mt-14 rounded-3xl bg-navy-900 text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-maple-500">
                <ShieldCheck className="w-4 h-4" />
                A Subsidiary of {SITE_CONFIG.parentCompany} • 24/7 Dispatch
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl">
                Ready to Lock In Your Canadian Charter Bus?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                Receive a personalized quote promptly—or call our bilingual dispatch team at{" "}
                {SITE_CONFIG.phoneDisplay}.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/quote"
                className="px-6 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-center shadow-md transition-colors"
              >
                Get a Free Quote
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-center inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Globe className="w-4 h-4 text-sky-400" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
