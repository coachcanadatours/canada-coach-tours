import { notFound } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Users, Briefcase, ArrowRight } from "lucide-react";
import { FLEET_VEHICLES, getFleetBySlug } from "@/data/fleet";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

export async function generateStaticParams() {
  return FLEET_VEHICLES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getFleetBySlug(slug);
  if (!vehicle) return {};
  const shortDesc = `${vehicle.capacity} ${vehicle.shortName.toLowerCase()} charter in Canada. ${vehicle.luggageCapacity}. Serving Toronto, Montreal, Vancouver, Calgary & Ottawa.`;
  return buildPageMetadata({
    title: `${vehicle.name} Rental | Coach Canada Tours`,
    description: shortDesc.slice(0, 158),
    path: `/fleet/${vehicle.slug}`,
    image: vehicle.image,
  });
}

export default async function FleetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getFleetBySlug(slug);
  if (!vehicle) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Fleet", path: "/fleet" },
    { name: vehicle.name, path: `/fleet/${vehicle.slug}` },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema({
      name: `${vehicle.name} Charter Rental Canada`,
      description: vehicle.description,
      urlPath: `/fleet/${vehicle.slug}`,
    }),
    buildFaqSchema(vehicle.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold">
                  <Users className="w-3.5 h-3.5 text-maple-500" />
                  {vehicle.capacity}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-semibold">
                  {vehicle.quoteBadge}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
                {vehicle.name}
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {vehicle.description}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/quote?fleet=${vehicle.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold shadow-md transition-colors"
                >
                  Request a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/fleet"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold transition-colors"
                >
                  Compare All 5 Vehicles
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-72 sm:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-5">
                Standard Onboard Amenities &amp; Safety Features
              </h2>
              <ul className="space-y-3">
                {vehicle.amenities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-maple-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display font-bold text-2xl text-navy-900 mb-4">
                Ideal Canadian Use Cases
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {vehicle.idealFor.map((use) => (
                  <span
                    key={use}
                    className="px-4 py-2 rounded-xl bg-sand-50 border border-slate-200 text-sm font-semibold text-navy-900"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-sand-50/70 p-6 space-y-4">
              <h2 className="font-display font-bold text-xl text-navy-900">
                Licensed Nationwide Dispatch &amp; Canadian Safety Standards
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every {vehicle.name.toLowerCase()} booked through Coach Canada Tours (a subsidiary
                of Canada Tours Coach LTD in Pickering, ON) is operated by a CVOR, CTQ, and National
                Safety Code (NSC) licensed Canadian carrier. Vehicles undergo digital pre-trip
                mechanical inspections, carry commercial passenger liability insurance, and are
                winter-equipped for Canadian highway corridors.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Need bilingual English/French operators, airport commercial bay staging, or
                multi-coach fleet coordination? Our 24/7 dispatch centre deploys this vehicle class
                across major hubs including{" "}
                <Link href="/locations/toronto-charter-bus" className="text-maple-600 font-semibold hover:underline">
                  Toronto &amp; GTA
                </Link>
                ,{" "}
                <Link href="/locations/montreal-coach-hire" className="text-maple-600 font-semibold hover:underline">
                  Montreal
                </Link>
                ,{" "}
                <Link href="/locations/ottawa-coach-charter" className="text-maple-600 font-semibold hover:underline">
                  Ottawa
                </Link>
                ,{" "}
                <Link href="/locations/vancouver-bus-rental" className="text-maple-600 font-semibold hover:underline">
                  Vancouver
                </Link>
                , and{" "}
                <Link href="/locations/calgary-charter-bus" className="text-maple-600 font-semibold hover:underline">
                  Calgary &amp; Banff
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-sand-50 p-6 sm:p-7">
              <h3 className="font-display font-bold text-xl text-navy-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-maple-600" />
                Technical Specifications
              </h3>
              <dl className="divide-y divide-slate-200 text-sm">
                {vehicle.specs.map((spec) => (
                  <div key={spec.label} className="py-3 flex justify-between gap-4">
                    <dt className="text-slate-500 font-medium">{spec.label}</dt>
                    <dd className="text-navy-900 font-semibold text-right">{spec.value}</dd>
                  </div>
                ))}
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Luggage Space</dt>
                  <dd className="text-navy-900 font-semibold text-right">
                    {vehicle.luggageCapacity}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Charter Quotes</dt>
                  <dd className="text-maple-600 font-bold text-right">Custom per Itinerary</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 text-center">
            {vehicle.shortName} FAQs
          </h2>
          <FaqAccordion faqs={vehicle.faqs} />
        </div>
      </section>
    </>
  );
}
