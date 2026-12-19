import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Charter Bus Services Across Canada | Corporate, Weddings, Schools & Sports",
  description:
    "Explore private Canadian charter bus services: corporate conferences, airport transfers, winery weddings, school trips, hockey team charters, ski shuttles & multi-day tours.",
  path: "/services",
  keywords: [
    "charter bus services Canada",
    "corporate shuttle Canada",
    "wedding bus rental Canada",
    "hockey team charter bus Canada",
  ],
});

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Private Charter Bus Services Across Canada
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Dedicated Canadian group transportation engineered for corporate conferences, YYZ/YUL/YVR/YYC
            airport transfers, winery weddings, school board excursions, and winter ski resorts.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-56 relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-navy-950/85 text-white text-xs font-semibold">
                  {service.startingRateCad}
                </span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h2 className="font-display font-bold text-2xl text-navy-900">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-maple-600 transition-colors"
                  >
                    {service.name}
                  </Link>
                </h2>
                <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
                  {service.heroSubheadline}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-slate-700 flex-1">
                  {service.highlights.slice(0, 3).map((h) => (
                    <li key={h.title} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-maple-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-navy-900">{h.title}:</strong> {h.description}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-maple-600"
                  >
                    Explore Service Details <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/quote?service=${encodeURIComponent(service.name)}`}
                    className="px-4 py-2 rounded-xl bg-maple-600 hover:bg-maple-700 text-white text-xs font-semibold transition-colors"
                  >
                    Get CAD Quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
