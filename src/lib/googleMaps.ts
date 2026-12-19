"use client";

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface PlaceSelection {
  address: string;
  lat?: number;
  lng?: number;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    google?: {
      maps?: any;
    };
  }
}
/* eslint-enable @typescript-eslint/no-explicit-any */

let mapsLoadPromise: Promise<typeof window.google | null> | null = null;

export function getGoogleMapsApiKey(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim() || "";
}

export function loadGoogleMaps(): Promise<typeof window.google | null> {
  if (typeof window === "undefined") {
    return Promise.resolve(null);
  }

  if (window.google?.maps?.places) {
    return Promise.resolve(window.google);
  }

  const apiKey = getGoogleMapsApiKey();
  if (!apiKey) {
    return Promise.resolve(null);
  }

  if (mapsLoadPromise) {
    return mapsLoadPromise;
  }

  mapsLoadPromise = new Promise((resolve) => {
    const existing = document.getElementById("google-maps-js-sdk") as HTMLScriptElement | null;
    if (existing) {
      if (window.google?.maps?.places) {
        resolve(window.google);
        return;
      }
      existing.addEventListener("load", () => resolve(window.google ?? null), { once: true });
      existing.addEventListener("error", () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.id = "google-maps-js-sdk";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&region=CA&language=en`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.google ?? null);
    script.onerror = () => {
      mapsLoadPromise = null;
      resolve(null);
    };
    document.head.appendChild(script);
  });

  return mapsLoadPromise;
}
