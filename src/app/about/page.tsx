import Link from "next/link";
import {
  ShieldCheck,
  Globe,
  Accessibility,
  Snowflake,
  CheckCircle2,
  ArrowRight,
  Award,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Coach Canada Tours | Safety Standards, Bilingual Drivers & FAQs",
  description:
    "Learn why Canadian event planners, school boards, and sports teams trust Coach Canada Tours: CVOR/CTQ/NSC compliance, $10M insurance, bilingual EN/FR drivers & AODA fleet.",
  path: "/about",
  keywords: [
    "Coach Canada Tours about",
    "CVOR NSC certified charter bus Canada",
    "bilingual charter bus drivers Canada",
    "wheelchair accessible motorcoach Canada",
  ],
});

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ];

  const schemas = [
    buildBreadcrumbSchema(breadcrumbs),
    buildFaqSchema(SITE_CONFIG.homepageFaqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="bg-navy-950 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} light />
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Built for Canadian Highways, Safety Compliance &amp; Bilingual Hospitality
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            For over 25 years, Coach Canada Tours has connected travellers across Ontario, Quebec,
            British Columbia, and Alberta with licensed motorcoach carriers, rigorously vetted
            drivers, and transparent CAD quotes.
          </p>
        </div>
      </section>

      {/* Four Pillars */}
      <section id="safety" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                icon: ShieldCheck,
                title: "CVOR, CTQ & NSC Certified",
                desc: "Every carrier passes federal National Safety Code (NSC), Ontario CVOR, and Quebec CTQ audits with $10M CAD liability coverage.",
              },
              {
                icon: Globe,
                title: "Bilingual EN / FR Drivers",
                desc: "Fluently bilingual English and French chauffeurs across Montreal, Quebec City, Ottawa–Gatineau, and national multi-day tours.",
              },
              {
                icon: Snowflake,
                title: "Canadian Winter Ready",
                desc: "Mandatory winter tires, commercial snow chains on BC mountain passes, Electronic Stability Control, and heated double-pane cabins.",
              },
              {
                icon: Accessibility,
                title: "AODA & ACA Accessible",
                desc: "Hydraulic wheelchair-lift motorcoaches and minibuses with Q'Straint tie-downs available at zero discriminatory surcharge.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl border border-slate-200 bg-sand-50/70"
              >
                <pillar.icon className="w-7 h-7 text-maple-600 mb-3" />
                <h2 className="font-display font-bold text-lg text-navy-900">{pillar.title}</h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
                Transport Canada Compliance
              </span>
              <h2 className="font-display font-bold text-3xl text-navy-900">
                Zero Compromises on Driver Vetting &amp; Preventive Maintenance
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Group organizers—whether a corporate conference director in downtown Toronto or an
                Ontario school principal planning a Grade 8 trip to Parliament Hill—deserve full
                transparency into who is behind the wheel.
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                {[
                  "Strict compliance with Transport Canada Commercial Vehicle Drivers Hours of Service",
                  "Mandatory pre-trip and post-trip mechanical safety inspections logged digitally",
                  "Vulnerable Sector Screening (VSS) cleared operators for all K–12 school board trips",
                  "Real-time 24/7 GPS fleet tracking and Canadian roadside backup dispatch",
                  "Transparent all-inclusive Canadian dollar (CAD) quotes with HST/GST/QST clarity",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-maple-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="/images/fleet-accessible.jpg"
                  alt="Uniformed Canadian charter motorcoach driver assisting passenger with wheelchair lift"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between p-4 rounded-2xl bg-navy-900 text-white text-sm">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Award className="w-5 h-5 text-amber-400" />
                  Rated {SITE_CONFIG.rating.value}/5 by {SITE_CONFIG.rating.count}+ Canadian Groups
                </span>
                <Link href="/quote" className="text-maple-400 hover:text-maple-300 font-bold">
                  Get Quote →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="py-16 bg-sand-50 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-maple-600">
              Answers for Planners
            </span>
            <h2 className="font-display font-bold text-3xl text-navy-900 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion faqs={SITE_CONFIG.homepageFaqs} />

          <div className="mt-10 text-center">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold shadow-md transition-colors"
            >
              Start Your Free CAD Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
