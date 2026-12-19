import { Suspense } from "react";
import { ShieldCheck, Phone, Clock, Globe, CheckCircle2, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MultiStepQuoteForm } from "@/components/MultiStepQuoteForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Get a Free Charter Bus Quote in Canada | Coach Canada Tours",
  description:
    "Request a fast, custom Canadian charter bus quote. Compare 56-passenger motorcoaches, minibuses & Sprinters with Wi-Fi, bilingual drivers & wheelchair lifts.",
  path: "/quote",
  keywords: [
    "charter bus quote Canada",
    "free coach bus estimate Canada",
    "rent a charter bus Canada quote",
  ],
});

export default function QuotePage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Get a Free Quote", path: "/quote" },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />

      <section className="bg-navy-950 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Request Your Free Canadian Charter Bus Quote
          </h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg max-w-2xl">
            Complete the quick 3-step planner below to receive a customized quote from our licensed
            Canadian dispatch team—or call {SITE_CONFIG.phoneDisplay} right now.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-slate-500">
                  Loading quote builder...
                </div>
              }
            >
              <MultiStepQuoteForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-navy-900 text-white p-6 space-y-4">
              <h2 className="font-display font-bold text-xl">Prefer to Speak Live?</h2>
              <p className="text-sm text-slate-300">
                Our 24/7 Canadian charter specialists can plan multi-bus conventions, last-minute
                airport transfers, and custom itineraries by phone.
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="w-full py-3.5 px-4 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-navy-900">
                Included With Every Quote
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  { icon: ShieldCheck, text: "CVOR, CTQ & NSC certified Canadian carriers with COI" },
                  { icon: Clock, text: "24/7 live dispatch & real-time flight delay monitoring" },
                  { icon: Globe, text: "Bilingual English/French drivers on request" },
                  { icon: CheckCircle2, text: "Itemized custom quotes tailored to your exact stops" },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <item.icon className="w-4 h-4 text-maple-600 shrink-0 mt-0.5" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-xs text-slate-600 space-y-1.5">
              <div className="font-display font-bold text-sm text-navy-900 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-maple-600" />
                Head Office: {SITE_CONFIG.headquarters.companyName}
              </div>
              <p>
                {SITE_CONFIG.headquarters.streetAddress}
                <br />
                {SITE_CONFIG.headquarters.addressLocality},{" "}
                {SITE_CONFIG.headquarters.addressRegion} {SITE_CONFIG.headquarters.postalCode}
              </p>
              <p className="text-slate-500 pt-1">{SITE_CONFIG.subsidiaryNotice}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
