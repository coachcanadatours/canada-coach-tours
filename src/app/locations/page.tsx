import Link from "next/link";
import { MapPin, Plane, ArrowRight, Globe } from "lucide-react";
import { LOCATIONS, PROVINCE_ORDER } from "@/data/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Canadian Charter Bus Locations | Toronto, Ottawa, Montreal, Vancouver & Calgary",
  description:
    "Explore Coach Canada Tours local hubs across Ontario, Quebec, British Columbia, and Alberta. Serving YYZ, YUL, YVR, YYC, YOW airports and major venues.",
  path: "/locations",
  keywords: [
    "charter bus locations Canada",
    "Toronto charter bus",
    "Montreal coach hire",
    "Vancouver bus rental",
    "Calgary charter bus",
    "Ottawa coach charter",
  ],
});

export default function LocationsIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Coast-to-Coast Canadian Charter Bus Locations
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Local staging depots, airport commercial bay permits, and regional drivers across
            Ontario, Quebec, British Columbia, and Alberta.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {PROVINCE_ORDER.map((province) => {
            const hubs = LOCATIONS.filter((l) => l.province === province);
            return (
              <div key={province}>
                <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-slate-300/80">
                  <MapPin className="w-6 h-6 text-maple-600" />
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900">
                    {province}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {hubs.map((hub) => (
                    <Link
                      key={hub.slug}
                      href={`/locations/${hub.slug}`}
                      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all flex flex-col"
                    >
                      <div className="h-44 relative overflow-hidden">
                        <img
                          src={hub.image}
                          alt={`${hub.city} charter bus rental`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-navy-950/85 text-white text-xs font-semibold">
                          {hub.startingRateCad}
                        </span>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-display font-bold text-xl text-navy-900 group-hover:text-maple-600 transition-colors">
                            {hub.city}, {hub.provinceCode}
                          </h3>
                          {hub.bilingualAvailable && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-800">
                              <Globe className="w-3 h-3" /> EN/FR
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 mt-2 line-clamp-3 flex-1">
                          {hub.heroSubheadline}
                        </p>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Plane className="w-3.5 h-3.5 text-maple-600" />
                            {hub.airportCodes[0]}
                          </span>
                          <span className="font-semibold text-navy-900 group-hover:text-maple-600 inline-flex items-center gap-1">
                            View Hub <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
