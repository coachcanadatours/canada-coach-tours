import { notFound } from "next/navigation";
import Link from "next/link";
import { Route, Clock, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { POPULAR_ROUTES, getRouteBySlug } from "@/data/routes";
import { getLocationBySlug } from "@/data/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuickQuoteHeroForm } from "@/components/QuickQuoteHeroForm";
import { GoogleMapWidget } from "@/components/GoogleMapWidget";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export async function generateStaticParams() {
  return POPULAR_ROUTES.map((r) => ({ route: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ route: string }>;
}) {
  const { route: routeSlug } = await params;
  const route = getRouteBySlug(routeSlug);
  if (!route) return {};
  return buildPageMetadata({
    title: route.metaTitle,
    description: route.metaDescription,
    path: `/routes/${route.slug}`,
    keywords: route.targetKeywords,
    image: route.image,
  });
}

export default async function RouteDetailPage({
  params,
}: {
  params: Promise<{ route: string }>;
}) {
  const { route: routeSlug } = await params;
  const route = getRouteBySlug(routeSlug);
  if (!route) notFound();

  const originHub = getLocationBySlug(route.originLocationSlug);
  const destHub = getLocationBySlug(route.destinationLocationSlug);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Popular Routes", path: "/routes" },
    { name: route.title, path: `/routes/${route.slug}` },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema({
      name: route.title,
      description: route.metaDescription,
      urlPath: `/routes/${route.slug}`,
      areaServed: `${route.origin} to ${route.destination}`,
    }),
    buildFaqSchema(route.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={route.image}
            alt={route.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold">
                  <Route className="w-3.5 h-3.5 text-maple-500" />
                  {route.distanceKm} km
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold">
                  <Clock className="w-3.5 h-3.5 text-sky-300" />
                  {route.estimatedDuration}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold">
                  {route.corridorTag}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
                {route.title}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                {route.heroSubheadline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <QuickQuoteHeroForm
                defaultPickup={route.origin}
                defaultDestination={route.destination}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Interactive Google Route Map */}
          <GoogleMapWidget
            mode="route"
            originLabel={`${route.origin}, Canada`}
            destinationLabel={`${route.destination}, Canada`}
            originCoords={originHub ? { lat: originHub.geo.lat, lng: originHub.geo.lng } : null}
            destinationCoords={destHub ? { lat: destHub.geo.lat, lng: destHub.geo.lng } : null}
            heightClass="h-72 sm:h-80"
          />

          {/* Vehicle Options Table (No Prices) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-2xl text-navy-900">
                  Available Charter Vehicles: {route.origin} → {route.destination}
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Choose the right vehicle size for your group and request a custom itinerary quote.
                </p>
              </div>
              <Link
                href={`/quote?pickup=${encodeURIComponent(route.origin)}&destination=${encodeURIComponent(route.destination)}`}
                className="px-5 py-2.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white text-sm font-semibold shrink-0 text-center"
              >
                Request Custom Quote
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="py-3.5 px-5 font-semibold">Vehicle Tier</th>
                    <th className="py-3.5 px-5 font-semibold">Passengers</th>
                    <th className="py-3.5 px-5 font-semibold">Onboard Features &amp; Luggage</th>
                    <th className="py-3.5 px-5 font-semibold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {route.fleetOptionsTable.map((row) => (
                    <tr key={row.vehicle} className="hover:bg-sand-50/70">
                      <td className="py-4 px-5 font-semibold text-navy-900">{row.vehicle}</td>
                      <td className="py-4 px-5 text-slate-600">{row.capacity}</td>
                      <td className="py-4 px-5 text-slate-700">{row.luggageAndFeatures}</td>
                      <td className="py-4 px-5 font-medium text-navy-900">{row.bestForTrip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
                Why Charter a Private Coach on This Canadian Corridor?
              </h2>
              {route.overviewParagraphs.map((p, idx) => (
                <p key={idx} className="text-slate-600 leading-relaxed text-base">
                  {p}
                </p>
              ))}

              <div className="pt-2">
                <h3 className="font-display font-bold text-xl text-navy-900 mb-3">Best For</h3>
                <ul className="space-y-2">
                  {route.bestFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-slate-700 text-sm sm:text-base"
                    >
                      <CheckCircle2 className="w-5 h-5 text-maple-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7">
                <h3 className="font-display font-bold text-xl flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-maple-500" />
                  Recommended Itinerary Stops
                </h3>
                <ul className="space-y-3 text-sm text-slate-200">
                  {route.recommendedStops.map((stop, i) => (
                    <li key={stop} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-maple-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{stop}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-sand-50 p-6 space-y-3">
                <h3 className="font-display font-bold text-lg text-navy-900">
                  Explore Connected City Hubs
                </h3>
                <div className="flex flex-col gap-2">
                  {originHub && (
                    <Link
                      href={`/locations/${originHub.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 hover:border-maple-600/50 text-sm font-semibold text-navy-900 hover:text-maple-600"
                    >
                      <span>{originHub.city} Charter Bus Hub</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                  {destHub && (
                    <Link
                      href={`/locations/${destHub.slug}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 hover:border-maple-600/50 text-sm font-semibold text-navy-900 hover:text-maple-600"
                    >
                      <span>{destHub.city} Charter Bus Hub</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 text-center">
            {route.title} — FAQs
          </h2>
          <FaqAccordion faqs={route.faqs} />
        </div>
      </section>
    </>
  );
}
