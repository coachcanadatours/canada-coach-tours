import Link from "next/link";
import { Route, Clock, ArrowRight } from "lucide-react";
import { POPULAR_ROUTES } from "@/data/routes";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Popular Canadian Charter Bus Routes | Toronto–Niagara, Vancouver–Whistler, Calgary–Banff",
  description:
    "Explore private intercity charter bus routes across Canada with CAD price guides: Toronto to Niagara Falls, Toronto to Montreal, Vancouver to Whistler & Calgary to Banff.",
  path: "/routes",
  keywords: [
    "Toronto to Niagara Falls charter bus",
    "Toronto to Montreal coach rental",
    "Vancouver to Whistler group shuttle",
    "Calgary to Banff private bus hire",
  ],
});

export default function RoutesIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Popular Routes", path: "/routes" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Popular Canadian Intercity Charter Bus Routes
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Private door-to-door motorcoach, mini-coach, and executive Sprinter transfers along
            Canada&apos;s most iconic highway and mountain corridors—all priced in CAD.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {POPULAR_ROUTES.map((route) => (
            <article
              key={route.slug}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
            >
              <div className="h-52 relative overflow-hidden">
                <img
                  src={route.image}
                  alt={route.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <Route className="w-3.5 h-3.5 text-maple-500" />
                    {route.distanceKm} km
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-300" />
                    {route.estimatedDuration}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h2 className="font-display font-bold text-xl text-navy-900 group-hover:text-maple-600 transition-colors">
                  <Link href={`/routes/${route.slug}`}>{route.title}</Link>
                </h2>
                <div className="text-xs font-bold text-maple-600 mt-2">{route.priceRangeCad}</div>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">
                  {route.heroSubheadline}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/routes/${route.slug}`}
                    className="text-sm font-bold text-navy-900 hover:text-maple-600 inline-flex items-center gap-1"
                  >
                    CAD Rates &amp; Stops <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/quote?pickup=${encodeURIComponent(route.origin)}&destination=${encodeURIComponent(route.destination)}`}
                    className="px-3.5 py-2 rounded-xl bg-maple-600 hover:bg-maple-700 text-white text-xs font-semibold"
                  >
                    Book Route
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
