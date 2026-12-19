"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, X } from "lucide-react";
import {
  hasGoogleMapsAuthFailed,
  loadGoogleMaps,
  onGoogleMapsAuthFailure,
  type PlaceSelection,
} from "@/lib/googleMaps";

interface LocationAutocompleteInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onSelectPlace?: (place: PlaceSelection) => void;
  placeholder?: string;
  required?: boolean;
  iconColorClass?: string;
  inputClassName?: string;
}

export function LocationAutocompleteInput({
  id,
  value,
  onChange,
  onSelectPlace,
  placeholder,
  required,
  iconColorClass = "text-slate-400",
  inputClassName = "w-full pl-9 pr-8 py-2.5 rounded-xl border border-slate-300 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-maple-600/30 focus:border-maple-600",
}: LocationAutocompleteInputProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const onChangeRef = useRef(onChange);
  const onSelectPlaceRef = useRef(onSelectPlace);
  const [mapsReady, setMapsReady] = useState(false);
  const [mapsFailed, setMapsFailed] = useState(() => hasGoogleMapsAuthFailed());

  onChangeRef.current = onChange;
  onSelectPlaceRef.current = onSelectPlace;

  // Always recover cleanly if Google Maps rejects the key/referrer so users can still type
  useEffect(() => {
    const restoreInput = () => {
      setMapsFailed(true);
      setMapsReady(false);
      const el = inputRef.current;
      if (el) {
        el.disabled = false;
        el.classList.remove("gm-err-autocomplete");
        el.style.backgroundImage = "";
        if (placeholder) {
          el.placeholder = placeholder;
        }
      }
    };

    const unsubscribe = onGoogleMapsAuthFailure(restoreInput);

    // Watch for Google Maps mutating the input to disabled/gm-err-autocomplete
    const el = inputRef.current;
    let observer: MutationObserver | null = null;
    if (el && typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(() => {
        if (el.disabled || el.classList.contains("gm-err-autocomplete")) {
          restoreInput();
        }
      });
      observer.observe(el, {
        attributes: true,
        attributeFilter: ["disabled", "class", "placeholder", "style"],
      });
    }

    return () => {
      unsubscribe();
      observer?.disconnect();
    };
  }, [placeholder]);

  useEffect(() => {
    if (mapsFailed) return;
    let active = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let listener: any = null;

    loadGoogleMaps().then((googleObj) => {
      if (!active || hasGoogleMapsAuthFailed() || !googleObj?.maps?.places || !inputRef.current) {
        return;
      }

      setMapsReady(true);

      const autocomplete = new googleObj.maps.places.Autocomplete(inputRef.current, {
        componentRestrictions: { country: "ca" },
        fields: ["formatted_address", "name", "geometry"],
      });

      listener = autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place) return;

        const name = typeof place.name === "string" ? place.name.trim() : "";
        const formatted =
          typeof place.formatted_address === "string" ? place.formatted_address.trim() : "";

        let displayValue = formatted || name;
        if (name && formatted && !formatted.toLowerCase().startsWith(name.toLowerCase())) {
          displayValue = `${name}, ${formatted}`;
        }

        const lat =
          place.geometry?.location && typeof place.geometry.location.lat === "function"
            ? place.geometry.location.lat()
            : undefined;
        const lng =
          place.geometry?.location && typeof place.geometry.location.lng === "function"
            ? place.geometry.location.lng()
            : undefined;

        if (displayValue) {
          onChangeRef.current(displayValue);
          onSelectPlaceRef.current?.({
            address: displayValue,
            lat,
            lng,
          });
        }
      });
    });

    return () => {
      active = false;
      if (listener && typeof listener.remove === "function") {
        listener.remove();
      }
    };
  }, [mapsFailed]);

  return (
    <div className="relative">
      <MapPin
        className={`w-4 h-4 ${iconColorClass} absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10`}
      />
      <input
        key={mapsFailed ? "plain-input" : "places-input"}
        ref={inputRef}
        id={id}
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && mapsReady && !mapsFailed) {
            const pacVisible = document.querySelector(".pac-container .pac-item-selected");
            if (pacVisible) {
              e.preventDefault();
            }
          }
        }}
        placeholder={placeholder}
        autoComplete="off"
        className={inputClassName}
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange("");
            onSelectPlace?.({ address: "" });
            inputRef.current?.focus();
          }}
          aria-label="Clear location"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
