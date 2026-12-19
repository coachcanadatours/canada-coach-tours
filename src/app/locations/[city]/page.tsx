import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Plane,
  CheckCircle2,
  Route,
  Globe,
  ArrowRight,
  Bus,
} from "lucide-react";
import { LOCATIONS, getLocationBySlug } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";
import { SERVICES } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuickQuoteHeroForm } from "@/components/QuickQuoteHeroForm";
import { GoogleMapWidget } from "@/components/GoogleMapWidget";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildLocalBusinessSchema,
  buildPageMetadata,
} from "@/lib/seo";

export async function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const hub = getLocationBySlug(city);
  if (!hub) return {};
  return buildPageMetadata({
    title: hub.metaTitle,
    description: hub.metaDescription,
    path: `/locations/${hub.slug}`,
    keywords: hub.targetKeywords,
    image: hub.image,
  });
}

export default async function LocationCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const hub = getLocationBySlug(city);
  if (!hub) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: `${hub.city}, ${hub.provinceCode}`, path: `/locations/${hub.slug}` },
  ];

  const relatedRoutes = POPULAR_ROUTES.filter((r) =>
    hub.relatedRouteSlugs.includes(r.slug)
  );
  const siblingHubs = LOCATIONS.filter(
    (l) => l.province === hub.province && l.slug !== hub.slug
  );

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildLocalBusinessSchema({
      city: hub.city,
      provinceCode: hub.provinceCode,
      lat: hub.geo.lat,
      lng: hub.geo.lng,
      urlPath: `/locations/${hub.slug}`,
      description: hub.metaDescription,
    }),
    buildFaqSchema(hub.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* Local SEO Hero */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hub.image}
            alt={hub.heroHeadline}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold uppercase">
                  <MapPin className="w-3.5 h-3.5" />
                  {hub.province} • {hub.hubBadge}
                </span>
                {hub.bilingualAvailable && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold">
                    <Globe className="w-3.5 h-3.5" />
                    Bilingual EN / FR Drivers Available
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
                {hub.heroHeadline}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                {hub.heroSubheadline}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {hub.airportCodes.map((ap) => (
                  <span
                    key={ap}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white"
                  >
                    <Plane className="w-3.5 h-3.5 text-maple-500" />
                    {ap}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <QuickQuoteHeroForm defaultPickup={`${hub.navLabel}, ${hub.provinceCode}`} />
            </div>
          </div>
        </div>
      </section>

      {/* Local Advantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {hub.whyChooseLocal.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-slate-200 bg-sand-50/70"
              >
                <CheckCircle2 className="w-6 h-6 text-maple-600 mb-3" />
                <h2 className="font-display font-bold text-lg text-navy-900">{item.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              {hub.localCopySections.map((sec) => (
                <div key={sec.heading} className="space-y-3">
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-slate-600 leading-relaxed text-base">
                      {p}
                    </p>
                  ))}
                </div>
              ))}

              <div className="pt-2">
                <h3 className="font-display font-bold text-xl text-navy-900 mb-3">
                  Popular Group Trips Departing {hub.city}
                </h3>
                <ul className="space-y-2.5">
                  {hub.popularTripsFromCity.map((trip) => (
                    <li
                      key={trip}
                      className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base"
                    >
                      <Route className="w-4 h-4 text-maple-600 shrink-0 mt-1" />
                      <span>{trip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <GoogleMapWidget
                mode="location"
                title={`${hub.city}, ${hub.provinceCode} Charter Bus Hub`}
                subtitle={`${hub.hubBadge} • ${hub.airportCodes.join(", ")}`}
                center={{ lat: hub.geo.lat, lng: hub.geo.lng }}
                zoom={11}
                heightClass="h-64"
              />

              <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7">
                <h3 className="font-display font-bold text-xl flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-maple-500" />
                  Key {hub.city} Venues &amp; Staging Hubs
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {hub.localLandmarks.map((lm) => (
                    <li key={lm} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-maple-500 mt-2 shrink-0" />
                      <span>{lm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-sand-50 p-6">
                <h3 className="font-display font-bold text-lg text-navy-900 mb-3 flex items-center gap-2">
                  <Bus className="w-5 h-5 text-maple-600" />
                  Fleet Available in {hub.city}
                </h3>
                <ul className="space-y-2 text-sm">
                  {FLEET_VEHICLES.map((v) => (
                    <li key={v.slug} className="flex items-center justify-between gap-2">
                      <Link
                        href={`/fleet/${v.slug}`}
                        className="font-semibold text-navy-900 hover:text-maple-600"
                      >
                        {v.name}
                      </Link>
                      <span className="text-xs text-slate-500 shrink-0">{v.capacity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Routes & Services */}
      <section className="py-16 bg-sand-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {relatedRoutes.length > 0 && (
            <div>
              <h2 className="font-display font-bold text-2xl text-navy-900 mb-5">
                Popular Charter Bus Routes From {hub.city}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedRoutes.map((route) => (
                  <Link
                    key={route.slug}
                    href={`/routes/${route.slug}`}
                    className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-maple-600/50 hover:shadow-md transition-all"
                  >
                    <div className="text-xs font-semibold text-maple-600">
                      {route.distanceKm} km • {route.estimatedDuration}
                    </div>
                    <h3 className="font-display font-bold text-lg text-navy-900 mt-1 group-hover:text-maple-600">
                      {route.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2">{route.corridorTag}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-display font-bold text-lg text-navy-900 mb-3">
                Charter Services in {hub.city}
              </h3>
              <div className="flex flex-wrap gap-2">
                {SERVICES.slice(0, 6).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="px-3 py-1.5 rounded-xl bg-sand-50 border border-slate-200 text-xs font-semibold text-navy-900 hover:text-maple-600"
                  >
                    {s.shortName}
                  </Link>
                ))}
              </div>
            </div>

            {siblingHubs.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display font-bold text-lg text-navy-900 mb-3">
                  Other {hub.province} Charter Hubs
                </h3>
                <div className="flex flex-wrap gap-2">
                  {siblingHubs.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/locations/${s.slug}`}
                      className="px-3.5 py-2 rounded-xl bg-sand-50 border border-slate-200 text-sm font-semibold text-navy-900 hover:text-maple-600 inline-flex items-center gap-1"
                    >
                      {s.city} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* City FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 text-center">
            {hub.city} Charter Bus FAQs
          </h2>
          <FaqAccordion faqs={hub.faqs} />
        </div>
      </section>
    </>
  );
}
