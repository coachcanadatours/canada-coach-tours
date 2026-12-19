import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, MapPin, Bus, ArrowRight, Route } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LOCATIONS } from "@/data/locations";
import { POPULAR_ROUTES } from "@/data/routes";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { QuickQuoteHeroForm } from "@/components/QuickQuoteHeroForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.targetKeywords,
    image: service.image,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.slug}` },
  ];

  const recommendedFleet = FLEET_VEHICLES.filter((v) =>
    service.recommendedFleetSlugs.includes(v.slug)
  );
  const relatedHubs = LOCATIONS.filter((l) =>
    service.relatedLocationSlugs.includes(l.slug)
  );
  const relatedRoutes = POPULAR_ROUTES.filter((r) =>
    service.relatedRouteSlugs.includes(r.slug)
  );

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema({
      name: `${service.name} — Coach Canada Tours`,
      description: service.metaDescription,
      urlPath: `/services/${service.slug}`,
      priceRange: service.startingRateCad,
    }),
    buildFaqSchema(service.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={service.image}
            alt={service.name}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold uppercase tracking-wider">
                {service.startingRateCad}
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
                {service.heroHeadline}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                {service.heroSubheadline}
              </p>
            </div>
            <div className="lg:col-span-5">
              <QuickQuoteHeroForm />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.highlights.map((h) => (
              <div
                key={h.title}
                className="p-6 rounded-2xl border border-slate-200 bg-sand-50/70"
              >
                <CheckCircle2 className="w-6 h-6 text-maple-600 mb-3" />
                <h2 className="font-display font-bold text-lg text-navy-900">{h.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{h.description}</p>
              </div>
            ))}
          </div>

          {/* Editorial Content + Canadian Venues */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              {service.bodySections.map((sec) => (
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
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy-900 text-white p-6 sm:p-7">
                <h3 className="font-display font-bold text-xl flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-maple-500" />
                  Major Canadian Venues &amp; Destinations Served
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-200">
                  {service.canadianVenues.map((venue) => (
                    <li key={venue} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-maple-500 mt-2 shrink-0" />
                      <span>{venue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Fleet */}
      <section className="py-16 bg-sand-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-8">
            Recommended Fleet for {service.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedFleet.map((vehicle) => (
              <Link
                key={vehicle.slug}
                href={`/fleet/${vehicle.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-xs font-semibold text-maple-600 flex items-center gap-1.5">
                    <Bus className="w-3.5 h-3.5" />
                    {vehicle.capacity} • {vehicle.dailyRateCad}
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900 mt-1 group-hover:text-maple-600">
                    {vehicle.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2">{vehicle.tagline}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Internal SEO Silo Links */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="font-display font-bold text-lg text-navy-900 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-maple-600" />
                Top Cities for {service.shortName}
              </h3>
              <div className="flex flex-wrap gap-2">
                {relatedHubs.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/locations/${hub.slug}`}
                    className="px-3.5 py-2 rounded-xl bg-sand-50 hover:bg-maple-50 text-sm font-semibold text-navy-900 hover:text-maple-600 border border-slate-200 transition-colors"
                  >
                    {hub.navLabel} Charter Bus →
                  </Link>
                ))}
              </div>
            </div>

            {relatedRoutes.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display font-bold text-lg text-navy-900 mb-3 flex items-center gap-2">
                  <Route className="w-4 h-4 text-maple-600" />
                  Related Intercity Routes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {relatedRoutes.map((route) => (
                    <Link
                      key={route.slug}
                      href={`/routes/${route.slug}`}
                      className="px-3.5 py-2 rounded-xl bg-sand-50 hover:bg-maple-50 text-sm font-semibold text-navy-900 hover:text-maple-600 border border-slate-200 transition-colors"
                    >
                      {route.title} →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 text-center">
            {service.name} — Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={service.faqs} />
          <div className="mt-8 text-center">
            <Link
              href={`/quote?service=${encodeURIComponent(service.name)}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold shadow-md transition-colors"
            >
              Request Your {service.shortName} CAD Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
