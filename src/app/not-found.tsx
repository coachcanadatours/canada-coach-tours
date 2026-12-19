import Link from "next/link";
import { ArrowRight, Bus } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="max-w-xl mx-auto px-4 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-navy-900 text-white flex items-center justify-center mx-auto">
          <Bus className="w-8 h-8 text-maple-500" />
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900">
          Route Not Found (404)
        </h1>
        <p className="text-slate-600">
          The page you are looking for may have moved. Explore our Canadian charter bus hubs, fleet,
          or request a free CAD quote below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-navy-900 hover:bg-navy-800 text-white font-semibold text-sm transition-colors"
          >
            Back to Homepage
          </Link>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm transition-colors"
          >
            Get a Free CAD Quote <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
