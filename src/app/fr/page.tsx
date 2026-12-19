import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle2, Globe, Bus, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MEDIA } from "@/lib/media";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Location d'Autocar Nolisé au Canada | Coach Canada Tours",
  description:
    "Louez un autocar de luxe avec chauffeur bilingue à Montréal (YUL), Québec, Ottawa, Toronto et partout au Canada. Filiale de Canada Tours Coach LTD.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/fr`,
    languages: {
      "en-CA": SITE_CONFIG.domain,
      "fr-CA": `${SITE_CONFIG.domain}/fr`,
      "x-default": SITE_CONFIG.domain,
    },
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.domain}/fr`,
    siteName: SITE_CONFIG.name,
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    title: "Location d'Autocar Nolisé au Canada | Coach Canada Tours",
    description:
      "Autocars de luxe 56 passagers, minibus et fourgons Sprinter avec chauffeurs bilingues à Montréal, Québec, Ottawa et Toronto.",
    images: [
      {
        url: MEDIA.heroMotorcoach,
        width: 1600,
        height: 900,
        alt: "Autocar de luxe Coach Canada Tours au Canada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Location d'Autocar Nolisé au Canada | Coach Canada Tours",
    description:
      "Autocars de luxe 56 passagers, minibus et fourgons Sprinter avec chauffeurs bilingues au Canada.",
    images: [MEDIA.heroMotorcoach],
  },
};

const FR_FAQS = [
  {
    question: "Offrez-vous des chauffeurs bilingues français et anglais au Québec et à Ottawa ?",
    answer:
      "Oui. Coach Canada Tours met à votre disposition des chauffeurs professionnels parfaitement bilingues (français et anglais) pour tous vos déplacements à Montréal, Québec, Mont-Tremblant, Gatineau–Ottawa et sur le corridor Montréal–Toronto.",
  },
  {
    question: "Quels types d'autocars et de minibus puis-je noliser ?",
    answer:
      "Notre flotte canadienne comprend des autocars de luxe 56 passagers avec toilette et Wi-Fi, des autocars exécutifs 46 à 55 places, des minibus 24 à 33 places, des fourgons exécutifs Sprinter 14 places et des autocars accessibles en fauteuil roulant.",
  },
  {
    question: "Vos transporteurs détiennent-ils les permis CTQ, CVOR et NSC ?",
    answer:
      "Absolument. En tant que filiale de Canada Tours Coach LTD, nous travaillons exclusivement avec des transporteurs licenciés conformes à la Commission des transports du Québec (CTQ), au CVOR ontarien et au Code canadien de sécurité (NSC).",
  },
  {
    question: "Comment obtenir une soumission gratuite pour mon groupe ?",
    answer:
      "Remplissez notre formulaire de soumission en ligne avec vos dates, votre nombre de passagers et votre itinéraire, ou appelez notre centrale canadienne 24/7 au (416) 444-3000 pour recevoir une estimation personnalisée sans obligation.",
  },
];

const FR_FLEET = [
  {
    name: "Autocar de luxe 56 passagers",
    href: "/fleet/56-passenger-luxury-motorcoach",
    summary: "Sièges inclinables avec ceintures 3 points, Wi-Fi LTE, prises 110V/USB, toilette à bord et grandes soutes à bagages pour skis ou sacs de hockey.",
  },
  {
    name: "Autocar exécutif 46–55 passagers",
    href: "/fleet/executive-coach-46-55",
    summary: "Idéal pour les congrès au Palais des congrès de Montréal, les délégations d'affaires et les circuits touristiques interprovinciaux.",
  },
  {
    name: "Minibus / Mini-autocar 24–33 places",
    href: "/fleet/minibus-mini-coach-24-33",
    summary: "Maniable en centre-ville et dans le Vieux-Québec pour les mariages, transferts aéroportuaires YUL et navettes corporatives.",
  },
  {
    name: "Fourgon exécutif Sprinter 14 places",
    href: "/fleet/14-passenger-executive-sprinter-van",
    summary: "Transport VIP discret pour cadres, petits groupes privés, transferts d'aéroport et escapades à Mont-Tremblant.",
  },
];

export default function FrenchCanadaPage() {
  const schemas = [
    buildBreadcrumbSchema([
      { name: "Accueil", path: "/" },
      { name: "Français (Canada)", path: "/fr" },
    ]),
    buildServiceSchema({
      name: "Location d'Autocar Nolisé avec Chauffeur Bilingue au Canada",
      description:
        "Service complet de location d'autocars de luxe, minibus et fourgons Sprinter avec chauffeurs bilingues à Montréal, Québec, Ottawa et partout au Canada.",
      urlPath: "/fr",
      areaServed: "Québec, Ontario et Canada",
    }),
    buildFaqSchema(FR_FAQS),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section className="bg-navy-950 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-sky-300">
            <Globe className="w-4 h-4" />
            Une filiale de {SITE_CONFIG.parentCompany} — Service Bilingue Français / Anglais
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
            Location d&apos;Autocar Nolisé avec Chauffeur Bilingue au Canada
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Coach Canada Tours dessert Montréal (YUL), le Palais des congrès de Montréal, la ville
            de Québec, Mont-Tremblant, Ottawa–Gatineau et Toronto avec des autocars de luxe 56
            passagers, minibus 24–33 places et fourgons exécutifs Sprinter certifiés CTQ, CVOR et
            NSC.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
            {[
              "Chauffeurs bilingues (français / anglais) certifiés CTQ & NSC",
              "Soumissions gratuites et personnalisées pour chaque itinéraire",
              "Navettes corporatives, congrès, écoles, équipes de hockey et mariages",
              "Autocars équipés pour l'hiver québécois avec Wi-Fi, prises 110V et toilette",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-maple-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold"
            >
              Obtenir une soumission gratuite
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold"
            >
              <Phone className="w-4 h-4 text-maple-500" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-600 text-slate-200 hover:text-white text-sm font-semibold"
            >
              View English Site (en-CA)
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 flex items-center gap-2.5">
              <Bus className="w-6 h-6 text-maple-600" />
              Notre Flotte d&apos;Autocars et Minibus au Québec et au Canada
            </h2>
            <p className="text-slate-600 mt-2 max-w-3xl">
              Chaque véhicule est inspecté avant le départ, adapté aux conditions hivernales
              canadiennes et conduit par un opérateur vérifié. Des autocars accessibles avec
              plateforme élévatrice pour fauteuil roulant sont aussi disponibles sur demande.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              {FR_FLEET.map((v) => (
                <Link
                  key={v.href}
                  href={v.href}
                  className="p-5 rounded-2xl border border-slate-200 bg-sand-50/70 hover:border-maple-600/50 transition-colors"
                >
                  <h3 className="font-display font-bold text-lg text-navy-900">{v.name}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{v.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="p-6 rounded-2xl bg-navy-900 text-white space-y-4">
              <h2 className="font-display font-bold text-xl flex items-center gap-2">
                <MapPin className="w-5 h-5 text-maple-500" />
                Corridors et Villes Desservies
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Nous coordonnons les départs locaux et les trajets longue distance partout au
                Québec, en Ontario, en Alberta et en Colombie-Britannique :
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Montréal (YUL)", href: "/locations/montreal-coach-hire" },
                  { label: "Ville de Québec", href: "/locations/quebec-city-coach-hire" },
                  { label: "Ottawa–Gatineau", href: "/locations/ottawa-coach-charter" },
                  { label: "Toronto & GTA", href: "/locations/toronto-charter-bus" },
                  { label: "Montréal → Québec", href: "/routes/montreal-to-quebec-city" },
                  { label: "Ottawa → Montréal", href: "/routes/ottawa-to-montreal" },
                  { label: "Toronto → Montréal", href: "/routes/toronto-to-montreal" },
                ].map((hub) => (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-maple-600 text-xs font-semibold text-white transition-colors"
                  >
                    {hub.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-sand-50 space-y-3">
              <h2 className="font-display font-bold text-xl text-navy-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-maple-600" />
                Sécurité &amp; Siège Social Canadien
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Coach Canada Tours est une filiale de{" "}
                <strong className="text-navy-900">{SITE_CONFIG.parentCompany}</strong>, située au{" "}
                {SITE_CONFIG.headquarters.streetAddress}, {SITE_CONFIG.headquarters.addressLocality}
                , {SITE_CONFIG.headquarters.addressRegion} {SITE_CONFIG.headquarters.postalCode}.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Nos chauffeurs respectent rigoureusement les heures de conduite de Transports Canada
                et offrent un accueil courtois en français comme en anglais pour vos invités,
                étudiants, équipes sportives et cadres.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-sand-50 border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-6 text-center">
            Questions Fréquentes — Location d&apos;Autocar (fr-CA)
          </h2>
          <FaqAccordion faqs={FR_FAQS} />
        </div>
      </section>
    </>
  );
}
