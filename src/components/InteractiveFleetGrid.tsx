"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, Wifi, Accessibility, Briefcase, ArrowRight } from "lucide-react";
import { FLEET_VEHICLES } from "@/data/fleet";

type FilterType = "all" | "large" | "mid" | "small" | "accessible";

export function InteractiveFleetGrid() {
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = FLEET_VEHICLES.filter((v) => {
    if (filter === "all") return true;
    if (filter === "large") return v.passengerMax >= 46;
    if (filter === "mid") return v.passengerMax >= 24 && v.passengerMax <= 33;
    if (filter === "small") return v.passengerMax <= 14;
    if (filter === "accessible") return v.wheelchairOption;
    return true;
  });

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { id: "all", label: "All Canadian Fleet (5)" },
          { id: "large", label: "46–56 Passengers" },
          { id: "mid", label: "24–33 Minibuses" },
          { id: "small", label: "11–14 Sprinters" },
          { id: "accessible", label: "Wheelchair Accessible" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as FilterType)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              filter === tab.id
                ? "bg-navy-900 text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:border-navy-900/40"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Fleet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((vehicle) => (
          <article
            key={vehicle.slug}
            className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col"
          >
            <div className="relative h-52 overflow-hidden bg-slate-100">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/85 backdrop-blur-xs text-white text-xs font-semibold">
                <Users className="w-3.5 h-3.5 text-maple-500" />
                {vehicle.capacity}
              </div>
              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 text-navy-900 text-xs font-bold shadow-xs">
                {vehicle.hourlyRateCad}
              </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display font-bold text-xl text-navy-900 group-hover:text-maple-600 transition-colors">
                <Link href={`/fleet/${vehicle.slug}`}>{vehicle.name}</Link>
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                {vehicle.tagline}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sand-50">
                  <Briefcase className="w-3.5 h-3.5 text-navy-700" />
                  {vehicle.washroom ? "Onboard Washroom" : "Rear Luggage Bay"}
                </span>
                {vehicle.wifiAndPower && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sand-50">
                    <Wifi className="w-3.5 h-3.5 text-navy-700" />
                    Wi-Fi &amp; Power
                  </span>
                )}
                {vehicle.wheelchairOption && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800">
                    <Accessibility className="w-3.5 h-3.5" />
                    AODA Option
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <Link
                  href={`/fleet/${vehicle.slug}`}
                  className="text-sm font-semibold text-navy-900 hover:text-maple-600 inline-flex items-center gap-1 transition-colors"
                >
                  View Specs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/quote?fleet=${vehicle.slug}`}
                  className="px-4 py-2 rounded-xl bg-maple-600 hover:bg-maple-700 text-white text-xs font-semibold transition-colors"
                >
                  Quote This Bus
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
