"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  Sparkles,
  Bus,
  Users,
  Luggage,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Accessibility,
  Snowflake,
} from "lucide-react";
import type { VehicleRecommendation } from "@/lib/vehicleRecommender";
import { trackEvent } from "@/lib/analytics";

const EXAMPLE_PROMPTS = [
  {
    label: "Hockey Team + Gear",
    prompt: "22 high school hockey players with full gear bags and 4 coaches",
  },
  {
    label: "Banff Ski Retreat (YYC)",
    prompt:
      "18 skiers flying into Calgary (YYC) heading to Banff with skis and large suitcases",
  },
  {
    label: "Accessible Niagara Wedding",
    prompt:
      "28 wedding guests shuttling in Niagara-on-the-Lake, 1 guest uses a wheelchair",
  },
  {
    label: "Toronto Executive Roadshow",
    prompt:
      "12 VIP executives landing at Toronto Pearson (YYZ) with carry-ons for a downtown roadshow",
  },
  {
    label: "Ottawa / Montreal School Trip",
    prompt:
      "44 Grade 8 students and 6 chaperones going from Toronto to Ottawa and Montreal with overnight suitcases, bilingual driver needed",
  },
];

interface ApiResponse {
  engine: "gemini" | "fallback";
  model: string;
  recommendation: VehicleRecommendation;
  error?: string;
}

export function AiVehicleRecommender() {
  const [prompt, setPrompt] = useState(EXAMPLE_PROMPTS[0].prompt);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);

  async function runRecommendation(textToAnalyze: string) {
    const cleaned = textToAnalyze.trim();
    if (cleaned.length < 3) {
      setError("Please describe your passenger count and any luggage or gear.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/recommend-vehicle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: cleaned }),
      });
      const data = (await res.json()) as ApiResponse;
      if (!res.ok) {
        throw new Error(data.error || "Could not analyze trip right now.");
      }
      setResult(data);
      trackEvent("ai_fleet_recommended", {
        vehicle_slug: data.recommendation.recommendedVehicle.slug,
        passengers: data.recommendation.parsed.totalPassengers,
        upgraded: data.recommendation.upgradedForCargoOrNeeds,
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call (416) 444-3000."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void runRecommendation(prompt);
  }

  const rec = result?.recommendation;

  return (
    <div
      id="recommend-my-fleet"
      className="scroll-mt-28 rounded-3xl bg-navy-950 text-white border border-navy-800 shadow-2xl overflow-hidden"
    >
      {/* Header Strip */}
      <div className="px-6 sm:px-8 pt-7 pb-6 border-b border-navy-800/90 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maple-600/20 border border-maple-500/40 text-maple-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            AI Vehicle &amp; Capacity Recommender
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
            <Snowflake className="w-3.5 h-3.5 text-sky-400" />
            Built for Canadian hockey gear, skis &amp; airport luggage
          </span>
        </div>

        <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
          Not Sure What Size Fleet You Need? Describe Your Group &amp; Gear
        </h2>
        <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl">
          Visitors often guess based on seats alone—forgetting hockey bags, goalie pads, skis, or
          checked suitcases. Tell our AI helper what you&apos;re bringing in plain English and we&apos;ll
          calculate exact seat and cargo bay capacity.
        </p>
      </div>

      {/* Input Area */}
      <div className="p-6 sm:p-8 space-y-5">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <label htmlFor="ai-vehicle-prompt" className="sr-only">
              Describe your passengers and luggage or sports equipment
            </label>
            <textarea
              id="ai-vehicle-prompt"
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='e.g. "22 high school hockey players with full gear bags and 4 coaches"'
              className="w-full rounded-2xl bg-navy-900 border border-navy-700 px-4 py-3.5 text-sm sm:text-base text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-maple-500 focus:border-maple-500 resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Quick Canadian Example Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 mr-1">Try an example:</span>
              {EXAMPLE_PROMPTS.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => {
                    setPrompt(ex.prompt);
                    void runRecommendation(ex.prompt);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
                >
                  {ex.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-maple-600 hover:bg-maple-700 disabled:opacity-70 text-white font-semibold text-sm shadow-md transition-all shrink-0 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Calculating Capacity...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Recommend My Fleet
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="rounded-xl bg-red-950/60 border border-red-500/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Recommendation Result Card */}
        {rec && (
          <div className="mt-6 rounded-2xl bg-white text-slate-900 overflow-hidden shadow-xl border border-slate-200">
            {/* Upgrade Alert Banner (when cargo/wheelchair upgrades tier beyond seat count) */}
            {rec.upgradedForCargoOrNeeds && rec.upgradeReason && (
              <div className="bg-amber-50 border-b border-amber-200 px-5 sm:px-6 py-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-display font-bold text-amber-950">
                    Smart Upgrade Recommended: {rec.seatOnlyVehicle.shortName} →{" "}
                    {rec.recommendedVehicle.shortName}
                  </div>
                  <p className="text-amber-900/90 mt-0.5 leading-relaxed">{rec.upgradeReason}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Vehicle Visual */}
              <div className="lg:col-span-5 relative bg-slate-100 min-h-[240px]">
                <img
                  src={rec.recommendedVehicle.image}
                  alt={rec.recommendedVehicle.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/90 text-white text-xs font-bold">
                    <Bus className="w-3.5 h-3.5 text-maple-500" />
                    {rec.vehicleCount} × {rec.recommendedVehicle.shortName}
                  </span>
                  {result?.engine === "gemini" && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-[11px] font-semibold">
                      <Sparkles className="w-3 h-3" /> AI Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Right Breakdown */}
              <div className="lg:col-span-7 p-6 sm:p-7 space-y-5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-maple-600">
                    Recommended Charter Vehicle
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-navy-900 mt-1">
                    {rec.vehicleCount > 1 ? `${rec.vehicleCount} × ` : ""}
                    {rec.recommendedVehicle.name}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {rec.coordinatorSummary}
                  </p>
                </div>

                {/* Seat + Cargo Utilization Meters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-sand-50 rounded-2xl p-4 border border-slate-200/80">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-navy-900 mb-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-maple-600" />
                        Seating Capacity
                      </span>
                      <span>
                        {rec.parsed.totalPassengers} / {rec.totalSeatsAvailable} seats
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-navy-900 transition-all duration-500"
                        style={{ width: `${rec.seatUtilizationPct}%` }}
                      />
                    </div>
                    {rec.parsed.wheelchairUsers > 0 && (
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                        <Accessibility className="w-3.5 h-3.5" />
                        Includes {rec.parsed.wheelchairUsers} secured wheelchair station
                        {rec.parsed.wheelchairUsers > 1 ? "s" : ""} (AODA lift)
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-navy-900 mb-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Luggage className="w-3.5 h-3.5 text-maple-600" />
                        Equipment &amp; Luggage Bay
                      </span>
                      <span>
                        ~{rec.estimatedCargoCuFt} / {rec.totalCargoCapacityCuFt} cu. ft.
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          rec.cargoUtilizationPct > 85 ? "bg-amber-500" : "bg-emerald-600"
                        }`}
                        style={{ width: `${rec.cargoUtilizationPct}%` }}
                      />
                    </div>
                    <div className="mt-1.5 text-[11px] text-slate-500">
                      {rec.recommendedVehicle.luggageCapacity}
                    </div>
                  </div>
                </div>

                {/* Detected Cargo Pills */}
                {rec.cargoBreakdown.length > 0 && (
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-2">
                      Calculated Gear &amp; Luggage Volume
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {rec.cargoBreakdown.map((item) => (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-navy-900"
                        >
                          <span>
                            {item.count} × {item.label}
                          </span>
                          <span className="text-slate-500">(~{item.cubicFeet} cu. ft.)</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Canadian Tips */}
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  {rec.canadianTips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={rec.quoteQueryString}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm shadow-md transition-colors"
                  >
                    Request Free Quote for This Coach
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/fleet/${rec.recommendedVehicle.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-navy-900 font-semibold text-sm transition-colors"
                  >
                    View Vehicle Specs
                  </Link>
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 ml-auto">
                    <ShieldCheck className="w-4 h-4 text-navy-700" />
                    Zero obligation
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
