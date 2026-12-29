"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation, Route, ExternalLink, MousePointerClick } from "lucide-react";
import {
  hasGoogleMapsAuthFailed,
  loadGoogleMaps,
  onGoogleMapsAuthFailure,
  type LatLngPoint,
  type PlaceSelection,
} from "@/lib/googleMaps";

interface LocationMapProps {
  mode: "location";
  title: string;
  subtitle?: string;
  center: LatLngPoint;
  zoom?: number;
  heightClass?: string;
}

interface RouteMapProps {
  mode: "route";
  originLabel?: string;
  destinationLabel?: string;
  originCoords?: LatLngPoint | null;
  destinationCoords?: LatLngPoint | null;
  interactivePick?: boolean;
  onPickOrigin?: (place: PlaceSelection) => void;
  onPickDestination?: (place: PlaceSelection) => void;
  heightClass?: string;
}

type GoogleMapWidgetProps = LocationMapProps | RouteMapProps;

const CANADA_CENTER: LatLngPoint = { lat: 46.5, lng: -84.3 };

export function GoogleMapWidget(props: GoogleMapWidgetProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapInstanceRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const directionsRendererRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const overlaysRef = useRef<any[]>([]);

  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">(() =>
    hasGoogleMapsAuthFailed() ? "unavailable" : "loading"
  );
  const [routeSummary, setRouteSummary] = useState<{
    distanceText: string;
    durationText: string;
  } | null>(null);
  const [pickTarget, setPickTarget] = useState<"origin" | "destination" | null>(null);

  const pickTargetRef = useRef(pickTarget);
  pickTargetRef.current = pickTarget;

  const onPickOriginRef = useRef(props.mode === "route" ? props.onPickOrigin : undefined);
  const onPickDestinationRef = useRef(props.mode === "route" ? props.onPickDestination : undefined);
  if (props.mode === "route") {
    onPickOriginRef.current = props.onPickOrigin;
    onPickDestinationRef.current = props.onPickDestination;
  }

  const clearOverlays = () => {
    for (const item of overlaysRef.current) {
      if (item && typeof item.setMap === "function") {
        item.setMap(null);
      }
    }
    overlaysRef.current = [];
  };

  // Listen for Google Maps auth/referrer failure so we hide broken grey map cleanly
  useEffect(() => {
    return onGoogleMapsAuthFailure(() => {
      setStatus("unavailable");
      setPickTarget(null);
    });
  }, []);

  // Initialize map instance once
  useEffect(() => {
    let mounted = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let clickListener: any = null;

    loadGoogleMaps().then((googleObj) => {
      if (!mounted || !mapContainerRef.current) return;
      if (!googleObj?.maps) {
        setStatus("unavailable");
        return;
      }

      const initialCenter =
        props.mode === "location"
          ? props.center
          : props.originCoords || props.destinationCoords || CANADA_CENTER;

      const initialZoom =
        props.mode === "location" ? props.zoom ?? 12 : props.originCoords ? 8 : 4;

      const map = new googleObj.maps.Map(mapContainerRef.current, {
        center: initialCenter,
        zoom: initialZoom,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        gestureHandling: "cooperative",
      });

      mapInstanceRef.current = map;
      setStatus("ready");

      if (props.mode === "route" && props.interactivePick) {
        const geocoder = new googleObj.maps.Geocoder();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        clickListener = map.addListener("click", (e: any) => {
          const activeTarget = pickTargetRef.current;
          if (!activeTarget || !e?.latLng) return;

          const lat = e.latLng.lat();
          const lng = e.latLng.lng();

          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          geocoder.geocode({ location: { lat, lng } }, (results: any[], geoStatus: string) => {
            const formatted =
              geoStatus === "OK" && results?.[0]?.formatted_address
                ? results[0].formatted_address
                : `${lat.toFixed(4)}, ${lng.toFixed(4)}`;

            const selection: PlaceSelection = { address: formatted, lat, lng };
            if (activeTarget === "origin") {
              onPickOriginRef.current?.(selection);
              setPickTarget("destination");
            } else {
              onPickDestinationRef.current?.(selection);
              setPickTarget(null);
            }
          });
        });
      }
    });

    return () => {
      mounted = false;
      if (clickListener && typeof clickListener.remove === "function") {
        clickListener.remove();
      }
      clearOverlays();
      if (directionsRendererRef.current) {
        directionsRendererRef.current.setMap(null);
        directionsRendererRef.current = null;
      }
      mapInstanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update location marker (mode === "location")
  const locLat = props.mode === "location" ? props.center.lat : 0;
  const locLng = props.mode === "location" ? props.center.lng : 0;
  const locTitle = props.mode === "location" ? props.title : "";
  const locSubtitle = props.mode === "location" ? props.subtitle || "" : "";

  useEffect(() => {
    if (status !== "ready" || props.mode !== "location") return;
    const googleObj = window.google;
    const map = mapInstanceRef.current;
    if (!googleObj?.maps || !map) return;

    clearOverlays();

    const position = { lat: locLat, lng: locLng };
    map.setCenter(position);

    const marker = new googleObj.maps.Marker({
      position,
      map,
      title: locTitle,
    });

    const infoWindow = new googleObj.maps.InfoWindow({
      content: `<div style="font-family: system-ui, sans-serif; padding: 2px 4px; max-width: 220px;">
        <div style="font-weight: 700; color: #0b1f33; font-size: 13px;">${locTitle.replace(/</g, "&lt;")}</div>
        ${locSubtitle ? `<div style="color: #475569; font-size: 12px; margin-top: 2px;">${locSubtitle.replace(/</g, "&lt;")}</div>` : ""}
      </div>`,
    });

    marker.addListener("click", () => infoWindow.open({ anchor: marker, map }));
    overlaysRef.current.push(marker);
  }, [status, props.mode, locLat, locLng, locTitle, locSubtitle]);

  // Update route / markers (mode === "route")
  const originLabel = props.mode === "route" ? props.originLabel?.trim() || "" : "";
  const destinationLabel = props.mode === "route" ? props.destinationLabel?.trim() || "" : "";
  const originLat = props.mode === "route" ? props.originCoords?.lat : undefined;
  const originLng = props.mode === "route" ? props.originCoords?.lng : undefined;
  const destLat = props.mode === "route" ? props.destinationCoords?.lat : undefined;
  const destLng = props.mode === "route" ? props.destinationCoords?.lng : undefined;

  useEffect(() => {
    if (status !== "ready" || props.mode !== "route") return;
    const googleObj = window.google;
    const map = mapInstanceRef.current;
    if (!googleObj?.maps || !map) return;

    const timer = setTimeout(() => {
      clearOverlays();
      setRouteSummary(null);

      if (directionsRendererRef.current) {
        directionsRendererRef.current.setMap(null);
      }

      const originVal =
        originLat !== undefined && originLng !== undefined
          ? { lat: originLat, lng: originLng }
          : originLabel || null;

      const destVal =
        destLat !== undefined && destLng !== undefined
          ? { lat: destLat, lng: destLng }
          : destinationLabel || null;

      const drawFallbackMarkers = (
        p1: LatLngPoint | null,
        p2: LatLngPoint | null
      ) => {
        const bounds = new googleObj.maps.LatLngBounds();
        let count = 0;

        if (p1) {
          const m1 = new googleObj.maps.Marker({
            position: p1,
            map,
            label: { text: "A", color: "#ffffff", fontWeight: "700" },
            title: originLabel || "Pickup",
          });
          overlaysRef.current.push(m1);
          bounds.extend(p1);
          count++;
        }

        if (p2) {
          const m2 = new googleObj.maps.Marker({
            position: p2,
            map,
            label: { text: "B", color: "#ffffff", fontWeight: "700" },
            title: destinationLabel || "Destination",
          });
          overlaysRef.current.push(m2);
          bounds.extend(p2);
          count++;
        }

        if (p1 && p2) {
          const line = new googleObj.maps.Polyline({
            path: [p1, p2],
            geodesic: true,
            strokeColor: "#c8102e",
            strokeOpacity: 0.9,
            strokeWeight: 4,
            map,
          });
          overlaysRef.current.push(line);
          map.fitBounds(bounds, 48);
        } else if (count === 1) {
          map.setCenter(p1 || p2);
          map.setZoom(11);
        }
      };

      if (originVal && destVal) {
        const directionsService = new googleObj.maps.DirectionsService();
        const renderer = new googleObj.maps.DirectionsRenderer({
          map,
          suppressMarkers: false,
          polylineOptions: {
            strokeColor: "#c8102e",
            strokeWeight: 5,
            strokeOpacity: 0.9,
          },
        });
        directionsRendererRef.current = renderer;

        directionsService.route(
          {
            origin: originVal,
            destination: destVal,
            travelMode: googleObj.maps.TravelMode.DRIVING,
            region: "CA",
          },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (result: any, dirStatus: string) => {
            if (dirStatus === "OK" && result) {
              renderer.setDirections(result);
              const leg = result.routes?.[0]?.legs?.[0];
              if (leg?.distance?.text && leg?.duration?.text) {
                setRouteSummary({
                  distanceText: leg.distance.text,
                  durationText: leg.duration.text,
                });
              }
            } else {
              renderer.setMap(null);
              const geocodeAddress = (addr: string): Promise<LatLngPoint | null> =>
                new Promise((resolve) => {
                  if (!addr) {
                    resolve(null);
                    return;
                  }
                  const geocoder = new googleObj.maps.Geocoder();
                  geocoder.geocode(
                    { address: addr, componentRestrictions: { country: "CA" } },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (results: any[], geoStatus: string) => {
                      const loc = results?.[0]?.geometry?.location;
                      if (geoStatus === "OK" && loc) {
                        resolve({ lat: loc.lat(), lng: loc.lng() });
                      } else {
                        resolve(null);
                      }
                    }
                  );
                });

              const p1Promise =
                originLat !== undefined && originLng !== undefined
                  ? Promise.resolve({ lat: originLat, lng: originLng })
                  : geocodeAddress(originLabel);
              const p2Promise =
                destLat !== undefined && destLng !== undefined
                  ? Promise.resolve({ lat: destLat, lng: destLng })
                  : geocodeAddress(destinationLabel);

              Promise.all([p1Promise, p2Promise]).then(([p1, p2]) => {
                if (p1 || p2) {
                  drawFallbackMarkers(p1, p2);
                }
              });
            }
          }
        );
      } else if (originLat !== undefined && originLng !== undefined) {
        drawFallbackMarkers({ lat: originLat, lng: originLng }, null);
      } else if (destLat !== undefined && destLng !== undefined) {
        drawFallbackMarkers(null, { lat: destLat, lng: destLng });
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [status, props.mode, originLabel, destinationLabel, originLat, originLng, destLat, destLng]);

  const heightClass = props.heightClass || "h-64 sm:h-72";

  if (status === "unavailable") {
    return null;
  }

  const externalMapHref =
    props.mode === "location"
      ? `https://www.google.com/maps/search/?api=1&query=${props.center.lat},${props.center.lng}`
      : originLabel && destinationLabel
        ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(originLabel)}&destination=${encodeURIComponent(destinationLabel)}&travelmode=driving`
        : "https://www.google.com/maps/place/Canada";

  return (
    <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs">
      {/* Header bar */}
      <div className="px-4 py-3 bg-sand-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {props.mode === "route" ? (
            <Route className="w-4 h-4 text-maple-600 shrink-0" />
          ) : (
            <MapPin className="w-4 h-4 text-maple-600 shrink-0" />
          )}
          <span className="font-display font-bold text-xs sm:text-sm text-navy-900 truncate">
            {props.mode === "location"
              ? props.title
              : originLabel && destinationLabel
                ? `${originLabel} → ${destinationLabel}`
                : "Interactive Canadian Route Map"}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {props.mode === "route" && routeSummary && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
              <Navigation className="w-3 h-3" />
              {routeSummary.distanceText} • {routeSummary.durationText}
            </span>
          )}

          {props.mode === "route" && props.interactivePick && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPickTarget(pickTarget === "origin" ? null : "origin")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  pickTarget === "origin"
                    ? "bg-navy-900 text-white border-navy-900"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                <MousePointerClick className="w-3 h-3" />
                {pickTarget === "origin" ? "Click Map for Pickup..." : "Pin Pickup"}
              </button>
              <button
                type="button"
                onClick={() => setPickTarget(pickTarget === "destination" ? null : "destination")}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  pickTarget === "destination"
                    ? "bg-maple-600 text-white border-maple-600"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                }`}
              >
                <MousePointerClick className="w-3 h-3" />
                {pickTarget === "destination" ? "Click Map for Drop-Off..." : "Pin Drop-Off"}
              </button>
            </div>
          )}

          <a
            href={externalMapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-maple-600 hover:text-maple-700"
          >
            Open Maps
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Map canvas */}
      <div className={`relative w-full ${heightClass} bg-slate-100`}>
        <div ref={mapContainerRef} className="w-full h-full" />
        {status === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-100/90 text-xs font-medium text-slate-500">
            Loading interactive Google Map...
          </div>
        )}
        {pickTarget && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-navy-900/95 text-white text-xs font-semibold shadow-lg pointer-events-none">
            Click anywhere on the map to set your{" "}
            {pickTarget === "origin" ? "Pickup Location" : "Destination"}
          </div>
        )}
      </div>
    </div>
  );
}
