import Link from "next/link";
import {
  ShieldCheck,
  Globe,
  Accessibility,
  Snowflake,
  CheckCircle2,
  ArrowRight,
  Award,
  MapPin,
  Phone,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MEDIA } from "@/lib/media";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GoogleMapWidget } from "@/components/GoogleMapWidget";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Coach Canada Tours | Canada Tours Coach LTD Safety, Bilingual Drivers & FAQs",
  description:
    "Coach Canada Tours is a subsidiary of Canada Tours Coach LTD in Pickering, ON. Learn about our CVOR/CTQ/NSC compliance, bilingual EN/FR drivers & AODA fleet.",
  path: "/about",
  keywords: [
    "Coach Canada Tours about",
    "Canada Tours Coach LTD",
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
          <span className="inline-block px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold uppercase tracking-wider mb-4">
            {SITE_CONFIG.subsidiaryNotice}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-3xl leading-tight">
            Built for Canadian Highways, Safety Compliance &amp; Bilingual Hospitality
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg max-w-2xl">
            Operating as a proud subsidiary of <strong className="text-white">{SITE_CONFIG.parentCompany}</strong>{" "}
            from our Pickering, Ontario Head Office, Coach Canada Tours connects travellers across
            Ontario, Quebec, British Columbia, and Alberta with licensed motorcoach carriers and
            rigorously vetted drivers.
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
                desc: "Every carrier passes federal National Safety Code (NSC), Ontario CVOR, and Quebec CTQ audits with full commercial liability coverage.",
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
                desc: "Hydraulic wheelchair-lift motorcoaches and minibuses with Q'Straint tie-downs available with no discriminatory surcharge.",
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
                  "Dedicated Canadian head office support from Canada Tours Coach LTD in Pickering, ON",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-maple-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-slate-200 bg-sand-50 p-5 space-y-2 text-sm">
                <div className="font-display font-bold text-navy-900 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-maple-600" />
                  Head Office: {SITE_CONFIG.headquarters.companyName}
                </div>
                <p className="text-slate-600">
                  {SITE_CONFIG.headquarters.streetAddress}, {SITE_CONFIG.headquarters.addressLocality},{" "}
                  {SITE_CONFIG.headquarters.addressRegion} {SITE_CONFIG.headquarters.postalCode}
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-maple-600 hover:text-maple-700"
                >
                  <Phone className="w-4 h-4" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <GoogleMapWidget
                mode="location"
                title="Head Office — Canada Tours Coach LTD"
                subtitle="1315 Pickering Parkway, Suite 300, Pickering, ON L1V 7G5"
                center={{ lat: 43.8355, lng: -79.0868 }}
                zoom={14}
                heightClass="h-60"
              />
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src={MEDIA.fleetAccessible}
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
              Start Your Free Custom Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
