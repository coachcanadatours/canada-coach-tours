import Link from "next/link";
import { Check, X, ArrowRight } from "lucide-react";
import { FLEET_VEHICLES } from "@/data/fleet";
import { InteractiveFleetGrid } from "@/components/InteractiveFleetGrid";
import { AiVehicleRecommender } from "@/components/AiVehicleRecommender";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Canadian Charter Bus Fleet | 56-Passenger Coaches, Minibuses & Sprinters",
  description:
    "Compare our modern Canadian charter bus fleet: 56-passenger luxury motorcoaches, 46–55 executive coaches, 24–33 minibuses, 14-passenger Sprinters & AODA wheelchair coaches.",
  path: "/fleet",
  keywords: [
    "56 passenger motorcoach Canada",
    "minibus rental Canada",
    "14 passenger Sprinter van Canada",
    "wheelchair accessible charter bus Canada",
  ],
});

export default function FleetIndexPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Our Modern Canadian Charter Bus &amp; Executive Fleet
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Every vehicle is operated by CVOR/CTQ/NSC-licensed Canadian carriers, maintained to
            winter highway standards, and available with tailored quotes for any itinerary.
          </p>
        </div>
      </section>

      <section className="py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <AiVehicleRecommender />
          </div>

          <InteractiveFleetGrid />

          {/* Comparison Table (No Prices) */}
          <div className="mt-16 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-200">
              <h2 className="font-display font-bold text-2xl text-navy-900">
                Side-by-Side Fleet Specifications Comparison
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="py-3.5 px-5 font-semibold">Vehicle Tier</th>
                    <th className="py-3.5 px-5 font-semibold">Capacity</th>
                    <th className="py-3.5 px-5 font-semibold">Luggage Capacity</th>
                    <th className="py-3.5 px-5 font-semibold">Washroom</th>
                    <th className="py-3.5 px-5 font-semibold">AODA Lift Option</th>
                    <th className="py-3.5 px-5 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {FLEET_VEHICLES.map((v) => (
                    <tr key={v.slug} className="hover:bg-sand-50/70">
                      <td className="py-4 px-5 font-semibold text-navy-900">
                        <Link href={`/fleet/${v.slug}`} className="hover:text-maple-600">
                          {v.name}
                        </Link>
                      </td>
                      <td className="py-4 px-5 text-slate-600">{v.capacity}</td>
                      <td className="py-4 px-5 text-slate-600">{v.luggageCapacity}</td>
                      <td className="py-4 px-5">
                        {v.washroom ? (
                          <Check className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <X className="w-5 h-5 text-slate-300" />
                        )}
                      </td>
                      <td className="py-4 px-5">
                        {v.wheelchairOption ? (
                          <Check className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <X className="w-5 h-5 text-slate-300" />
                        )}
                      </td>
                      <td className="py-4 px-5">
                        <Link
                          href={`/quote?fleet=${v.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-maple-600 hover:text-maple-700"
                        >
                          Request Quote <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
