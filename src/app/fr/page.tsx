import type { Metadata } from "next";
import Link from "next/link";
import { Phone, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = {
  title: "Location d'Autocar Nolisé au Canada | Coach Canada Tours (fr-CA)",
  description:
    "Louez un autocar de luxe avec chauffeur bilingue au Québec, à Montréal (YUL), Québec, Ottawa, Toronto et partout au Canada. Une filiale de Canada Tours Coach LTD.",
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

export default function FrenchCanadaPage() {
  return (
    <section className="bg-navy-950 text-white py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-sky-300">
          <Globe className="w-4 h-4" />
          Une filiale de {SITE_CONFIG.parentCompany} — Service Bilingue Français / Anglais
        </span>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
          Location d&apos;Autocar Nolisé avec Chauffeur Bilingue au Canada
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
          Coach Canada Tours dessert Montréal (YUL), le Palais des congrès de Montréal, la ville de
          Québec, Mont-Tremblant, Ottawa–Gatineau et Toronto avec des autocars de luxe 56 passagers,
          minibus 24–33 places et fourgons exécutifs Sprinter certifiés CTQ et CVOR.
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
  );
}
