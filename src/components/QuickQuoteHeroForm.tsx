"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Users, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { LocationAutocompleteInput } from "@/components/LocationAutocompleteInput";
import { trackEvent } from "@/lib/analytics";

export function QuickQuoteHeroForm({
  defaultPickup = "",
  defaultDestination = "",
}: {
  defaultPickup?: string;
  defaultDestination?: string;
}) {
  const router = useRouter();
  const [pickup, setPickup] = useState(defaultPickup);
  const [destination, setDestination] = useState(defaultDestination);
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("45");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanPickup = pickup.trim();
    const cleanDest = destination.trim();
    const params = new URLSearchParams();
    if (cleanPickup) params.set("pickup", cleanPickup);
    if (cleanDest) params.set("destination", cleanDest);
    if (date) params.set("date", date);
    if (passengers) params.set("passengers", passengers);
    if (cleanPickup && cleanDest) {
      params.set("fasttrack", "1");
    }

    trackEvent("hero_quote_started", {
      pickup: cleanPickup,
      destination: cleanDest,
      passengers: Number(passengers) || 45,
      has_date: Boolean(date),
    });

    router.push(`/quote?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-5 sm:p-6 text-left"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="font-display font-bold text-lg sm:text-xl text-navy-900">
            Get Your Free Charter Quote
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Custom Canadian quote in ~15 mins • Zero obligation
          </p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          24/7 Dispatch
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="hero-pickup"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Pickup City or Airport *
          </label>
          <LocationAutocompleteInput
            id="hero-pickup"
            required
            value={pickup}
            onChange={setPickup}
            placeholder="Toronto Pearson (YYZ)"
            iconColorClass="text-slate-400"
          />
        </div>

        <div>
          <label
            htmlFor="hero-destination"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Destination *
          </label>
          <LocationAutocompleteInput
            id="hero-destination"
            required
            value={destination}
            onChange={setDestination}
            placeholder="Niagara Falls / Banff"
            iconColorClass="text-maple-600"
          />
        </div>

        <div>
          <label
            htmlFor="hero-date"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Departure Date <span className="font-normal text-slate-400">(Optional)</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hero-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="hero-passengers"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Passenger Count *
          </label>
          <div className="relative">
            <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hero-passengers"
              type="number"
              min={1}
              max={5000}
              required
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              placeholder="45"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full py-3.5 px-5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm sm:text-base shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        Get My Free Custom Quote
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-[11px] text-slate-500 text-center mt-2.5">
        No credit card required • Instant dispatch across Ontario, Quebec, BC &amp; Alberta.
      </p>
    </form>
  );
}
