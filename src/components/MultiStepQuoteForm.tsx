"use client";

import { useState, useMemo, useEffect, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Bus,
  Calendar,
  Users,
  Phone,
  Sparkles,
  Loader2,
  ArrowLeftRight,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Clock,
  ShieldCheck,
  Pencil,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { FLEET_VEHICLES } from "@/data/fleet";
import { LocationAutocompleteInput } from "@/components/LocationAutocompleteInput";
import { GoogleMapWidget } from "@/components/GoogleMapWidget";
import type { LatLngPoint } from "@/lib/googleMaps";
import { trackEvent } from "@/lib/analytics";

const TRIP_TYPES = [
  "Corporate Event / Conference",
  "Airport Group Transfer (YYZ / YUL / YVR / YYC)",
  "Wedding Guest Shuttle",
  "School Field Trip / Campus Shuttle",
  "Sports / Hockey Team Charter",
  "Multi-Day Tour / Sightseeing",
  "Ski & Winter Resort Transfer",
  "Employee / Recurring Shuttle",
];

const AMENITY_OPTIONS = [
  { id: "wifi", label: "High-Speed Canadian LTE Wi-Fi" },
  { id: "power", label: "110V / USB Power Outlets" },
  { id: "washroom", label: "Onboard Flush Washroom" },
  { id: "bilingual", label: "Bilingual Driver (English / French)" },
  { id: "wheelchair", label: "Wheelchair Lift (AODA / ACA Accessible)" },
  { id: "gear", label: "Extra Underfloor Bay (Hockey Bags / Skis)" },
];

export function MultiStepQuoteForm() {
  const searchParams = useSearchParams();

  const initialPickup = searchParams.get("pickup") || "";
  const initialDestination = searchParams.get("destination") || "";
  const isFastTrack =
    searchParams.get("fasttrack") === "1" &&
    initialPickup.trim().length > 0 &&
    initialDestination.trim().length > 0;

  const [step, setStep] = useState<1 | 2>(isFastTrack ? 2 : 1);
  const [showCoachOptions, setShowCoachOptions] = useState(
    Boolean(searchParams.get("fleet") || searchParams.get("amenities"))
  );
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Step 1 fields
  const [tripType, setTripType] = useState(
    searchParams.get("service") || TRIP_TYPES[0]
  );
  const [tripMode, setTripMode] = useState<"roundtrip" | "oneway" | "multiday">(
    "roundtrip"
  );
  const [pickup, setPickup] = useState(initialPickup);
  const [destination, setDestination] = useState(initialDestination);
  const [pickupCoords, setPickupCoords] = useState<LatLngPoint | null>(null);
  const [destinationCoords, setDestinationCoords] = useState<LatLngPoint | null>(null);
  const [departureDate, setDepartureDate] = useState(
    searchParams.get("date") || ""
  );
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState(
    Number(searchParams.get("passengers")) || 40
  );

  // Coach & amenities
  const [selectedFleetSlug, setSelectedFleetSlug] = useState(
    searchParams.get("fleet") || ""
  );
  const [amenities, setAmenities] = useState<string[]>(() => {
    const param = searchParams.get("amenities");
    if (param) {
      const parsed = param.split(",").filter(Boolean);
      if (parsed.length > 0) return parsed;
    }
    return ["wifi", "power"];
  });

  // Step 2 fields (Contact)
  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState(searchParams.get("notes") || "");

  useEffect(() => {
    trackEvent("quote_step_view", {
      step,
      fast_track: isFastTrack,
    });
  }, [step, isFastTrack]);

  const recommendedFleet = useMemo(() => {
    if (amenities.includes("wheelchair")) {
      return FLEET_VEHICLES.find((v) => v.slug === "wheelchair-accessible-coaches")!;
    }
    if (passengers <= 14) {
      return FLEET_VEHICLES.find(
        (v) => v.slug === "14-passenger-executive-sprinter-van"
      )!;
    }
    if (passengers <= 33) {
      return FLEET_VEHICLES.find((v) => v.slug === "minibus-mini-coach-24-33")!;
    }
    return FLEET_VEHICLES.find(
      (v) => v.slug === "56-passenger-luxury-motorcoach"
    )!;
  }, [passengers, amenities]);

  const activeFleet =
    FLEET_VEHICLES.find((v) => v.slug === selectedFleetSlug) || recommendedFleet;

  const estimatedCoaches = Math.max(
    1,
    Math.ceil(passengers / activeFleet.passengerMax)
  );

  function toggleAmenity(id: string) {
    setAmenities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleContinueToContact() {
    if (!pickup.trim() || !destination.trim()) {
      setStepError("Please enter both a pickup location and a destination to continue.");
      return;
    }
    setStepError(null);
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    if (!pickup.trim() || !destination.trim()) {
      setStep(1);
      setStepError("Please enter both your pickup location and destination.");
      return;
    }
    if (!fullName.trim()) {
      setSubmitError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setSubmitError("Please enter a valid email address so we can send your quote.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setSubmitError("Please enter a valid phone number (at least 7 digits).");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripType,
          tripMode,
          pickup: pickup.trim(),
          destination: destination.trim(),
          departureDate,
          returnDate: tripMode === "oneway" ? null : returnDate || null,
          passengers,
          vehicleSlug: activeFleet.slug,
          vehicleName: activeFleet.name,
          estimatedCoaches,
          amenities,
          fullName: fullName.trim(),
          organization: organization.trim() || null,
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim() || null,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; referenceNumber?: string; error?: string }
        | null;

      if (!res.ok || !data?.ok || !data.referenceNumber) {
        const msg =
          data?.error ||
          "We could not submit your quote right now. Please check your details or call (416) 444-3000.";
        setSubmitError(msg);
        trackEvent("quote_submit_error", {
          status: res.status,
          error: msg.slice(0, 100),
        });
        return;
      }

      setSubmittedRef(data.referenceNumber);
      trackEvent("quote_submitted", {
        reference_number: data.referenceNumber,
        trip_type: tripType,
        passengers,
        vehicle_slug: activeFleet.slug,
        estimated_coaches: estimatedCoaches,
      });
    } catch {
      const msg =
        "Network error while sending your quote. Please try again or call (416) 444-3000.";
      setSubmitError(msg);
      trackEvent("quote_submit_error", { error: "network_error" });
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-navy-900 text-xs font-bold tracking-wider uppercase mb-3">
          Reference #{submittedRef}
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy-900 mb-3">
          Your Canadian Charter Quote Request Is Received!
        </h2>
        <p className="text-slate-600 max-w-xl mx-auto mb-8">
          Thank you, <strong className="text-navy-900">{fullName}</strong>. A dedicated Coach Canada
          Tours coordinator (a subsidiary of {SITE_CONFIG.parentCompany}) is preparing your custom
          quote and will email <strong className="text-navy-900">{email}</strong> promptly.
        </p>

        <div className="bg-sand-50 rounded-2xl p-6 text-left max-w-xl mx-auto mb-8 border border-slate-200/80 space-y-2.5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Route:</span>
            <span className="font-semibold text-navy-900 text-right">
              {pickup || "TBD"} → {destination || "TBD"}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Departure Date:</span>
            <span className="font-semibold text-navy-900">
              {departureDate || "Flexible"}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Group Size:</span>
            <span className="font-semibold text-navy-900">
              {passengers} passengers ({estimatedCoaches} × {activeFleet.shortName})
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Quote Status:</span>
            <span className="font-bold text-emerald-700">Assigned to Canadian Dispatch</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 text-white font-semibold hover:bg-navy-800 transition-colors"
          >
            <Phone className="w-4 h-4 text-maple-500" />
            Need Urgent Dispatch? Call {SITE_CONFIG.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setStep(1);
            }}
            className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Submit Another Trip
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Compact 2-Step Stepper Header */}
      <div className="bg-navy-900 px-5 sm:px-8 py-4 text-white">
        <div className="flex items-center justify-center gap-6 sm:gap-12">
          {[
            { num: 1, label: "Trip & Coach" },
            { num: 2, label: "Contact Details" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num === 1) setStep(1);
                if (s.num === 2 && pickup.trim() && destination.trim()) setStep(2);
              }}
              className={`flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                step === s.num
                  ? "text-white"
                  : step > s.num
                    ? "text-emerald-400"
                    : "text-slate-400"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step === s.num
                    ? "bg-maple-600 text-white"
                    : step > s.num
                      ? "bg-emerald-500 text-navy-950"
                      : "bg-navy-800 text-slate-400"
                }`}
              >
                {step > s.num ? "✓" : s.num}
              </span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 sm:p-8" noValidate>
        {/* STEP 1: TRIP + AUTO-MATCHED COACH */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-navy-900">
                Step 1: Tell Us About Your Canadian Trip
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Enter your route and headcount—we automatically match the right licensed vehicle.
              </p>
            </div>

            {stepError && (
              <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{stepError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Pickup Address, City or Airport *
                  </label>
                  <LocationAutocompleteInput
                    required
                    value={pickup}
                    onChange={(val) => {
                      setPickup(val);
                      if (!val) setPickupCoords(null);
                      if (stepError) setStepError(null);
                    }}
                    onSelectPlace={(place) => {
                      setPickup(place.address);
                      setPickupCoords(
                        place.lat !== undefined && place.lng !== undefined
                          ? { lat: place.lat, lng: place.lng }
                          : null
                      );
                    }}
                    placeholder="Toronto Pearson (YYZ) or address"
                    iconColorClass="text-slate-400"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Drop-Off / Destination *
                    </label>
                    {(pickup || destination) && (
                      <button
                        type="button"
                        onClick={() => {
                          setPickup(destination);
                          setDestination(pickup);
                          setPickupCoords(destinationCoords);
                          setDestinationCoords(pickupCoords);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-maple-600 hover:text-maple-700 cursor-pointer"
                      >
                        <ArrowLeftRight className="w-3 h-3" />
                        Swap
                      </button>
                    )}
                  </div>
                  <LocationAutocompleteInput
                    required
                    value={destination}
                    onChange={(val) => {
                      setDestination(val);
                      if (!val) setDestinationCoords(null);
                      if (stepError) setStepError(null);
                    }}
                    onSelectPlace={(place) => {
                      setDestination(place.address);
                      setDestinationCoords(
                        place.lat !== undefined && place.lng !== undefined
                          ? { lat: place.lat, lng: place.lng }
                          : null
                      );
                    }}
                    placeholder="Niagara Falls, Banff, Old Montreal"
                    iconColorClass="text-maple-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Departure Date <span className="normal-case font-normal text-slate-400">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                    />
                  </div>
                </div>

                {tripMode !== "oneway" && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Return Date <span className="normal-case font-normal text-slate-400">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Passengers *
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      min={1}
                      max={5000}
                      required
                      value={passengers}
                      onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Service / Event Type
                  </label>
                  <select
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 bg-white focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                  >
                    {TRIP_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    Trip Format
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "roundtrip", label: "Round-Trip" },
                      { id: "oneway", label: "One-Way" },
                      { id: "multiday", label: "Multi-Day" },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() =>
                          setTripMode(mode.id as "roundtrip" | "oneway" | "multiday")
                        }
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          tripMode === mode.id
                            ? "bg-navy-900 text-white border-navy-900"
                            : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Auto-Matched Fleet Summary + Optional Expandable Selector */}
              <div className="rounded-2xl border border-slate-200 bg-sand-50/70 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-navy-900 text-white flex items-center justify-center shrink-0">
                      <Bus className="w-4 h-4 text-maple-500" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Auto-Matched Fleet for {passengers} Guests
                      </div>
                      <div className="font-display font-bold text-sm text-navy-900 truncate">
                        {estimatedCoaches} × {activeFleet.name}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCoachOptions((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer shrink-0"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-maple-600" />
                    {showCoachOptions ? "Hide Options" : "Customize Fleet"}
                    {showCoachOptions ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {showCoachOptions && (
                  <div className="pt-3 border-t border-slate-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {FLEET_VEHICLES.map((vehicle) => {
                        const isSelected = activeFleet.slug === vehicle.slug;
                        const isRec = recommendedFleet.slug === vehicle.slug;
                        return (
                          <button
                            key={vehicle.slug}
                            type="button"
                            onClick={() => setSelectedFleetSlug(vehicle.slug)}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? "border-maple-600 bg-white ring-2 ring-maple-600/20"
                                : "border-slate-200 hover:border-slate-300 bg-white"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-display font-bold text-xs sm:text-sm text-navy-900">
                                {vehicle.name}
                              </div>
                              {isRec && (
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                                  Best Match
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">{vehicle.capacity}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2">
                        Amenities &amp; Driver Preferences
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {AMENITY_OPTIONS.map((opt) => {
                          const checked = amenities.includes(opt.id);
                          return (
                            <label
                              key={opt.id}
                              className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs sm:text-sm transition-colors ${
                                checked
                                  ? "border-navy-900 bg-white"
                                  : "border-slate-200 bg-white/70 hover:bg-white"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleAmenity(opt.id)}
                                className="w-4 h-4 accent-maple-600 rounded"
                              />
                              <span className="font-medium text-navy-900">{opt.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <GoogleMapWidget
                mode="route"
                originLabel={pickup}
                destinationLabel={destination}
                originCoords={pickupCoords}
                destinationCoords={destinationCoords}
                interactivePick
                heightClass="h-52 sm:h-60"
                onPickOrigin={(place) => {
                  setPickup(place.address);
                  if (place.lat !== undefined && place.lng !== undefined) {
                    setPickupCoords({ lat: place.lat, lng: place.lng });
                  }
                }}
                onPickDestination={(place) => {
                  setDestination(place.address);
                  if (place.lat !== undefined && place.lng !== undefined) {
                    setDestinationCoords({ lat: place.lat, lng: place.lng });
                  }
                }}
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleContinueToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 text-white font-semibold text-sm sm:text-base shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Next: Contact Details
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: CONTACT DETAILS & INSTANT SUBMIT */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Editable Trip Summary Banner (especially helpful on Fast-Track from Hero!) */}
            <div className="rounded-2xl bg-sand-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 text-xs sm:text-sm min-w-0">
                <div className="font-display font-bold text-navy-900">
                  {pickup || "Origin TBD"} → {destination || "Destination TBD"}
                </div>
                <div className="text-slate-600">
                  {passengers} passengers •{" "}
                  <strong className="text-navy-900">
                    {estimatedCoaches} × {activeFleet.shortName}
                  </strong>
                  {departureDate ? ` • ${departureDate}` : " • Flexible date"}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer shrink-0"
              >
                <Pencil className="w-3.5 h-3.5 text-maple-600" />
                Edit Trip / Coach
              </button>
            </div>

            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-navy-900">
                Almost Done! Where Should We Send Your Free Quote?
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Our Pickering dispatch team responds in ~15 minutes. No credit card, no spam (PIPEDA compliant).
              </p>
            </div>

            {submitError && (
              <div className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (submitError) setSubmitError(null);
                  }}
                  placeholder="Alex Tremblay"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (submitError) setSubmitError(null);
                  }}
                  placeholder="(416) 555-0199"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitError) setSubmitError(null);
                  }}
                  placeholder="alex@company.ca"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Company, School or Team <span className="normal-case font-normal text-slate-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company, school or team name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Stops, Flight Numbers or Gear Notes <span className="normal-case font-normal text-slate-400">(Optional)</span>
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Pickup time, flight number (YYZ/YUL/YVR), hotel stops, hockey bags or skis..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600"
              />
            </div>

            {/* Fast-Response Trust Strip */}
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-900">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                Free custom quote in ~15 mins
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                No credit card • Zero obligation • CVOR &amp; NSC licensed
              </span>
            </div>

            <div className="pt-1 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-maple-600 hover:bg-maple-700 disabled:opacity-70 text-white font-semibold text-sm sm:text-base shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Get My Free Quote
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
