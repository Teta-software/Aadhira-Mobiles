import { useEffect, useRef, useState, useCallback } from "react";
import { SHOP_CONFIG } from "../../data/config";
import { calculateDistance } from "../../utils/helpers";

// ─── Nominatim reverse geocode: lat/lng → address string ─────────────────────
async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=17&addressdetails=1`,
      { headers: { "Accept-Language": "en-IN,en" } },
    );
    if (!res.ok) return "";
    const data = await res.json();
    return data.display_name || "";
  } catch {
    return "";
  }
}

// ─── Nominatim forward geocode: address string → result array ────────────────
async function forwardGeocode(query) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1&countrycodes=in`,
      { headers: { "Accept-Language": "en-IN,en" } },
    );
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

// ─── Build the shop marker HTML ───────────────────────────────────────────────
function shopIconHtml() {
  return `<div style="
    width:40px;height:40px;
    background:linear-gradient(135deg,#00151e,#0d6e8a);
    border-radius:50% 50% 50% 0;
    transform:rotate(-45deg);
    display:flex;align-items:center;justify-content:center;
    border:3px solid #fff;
    box-shadow:0 4px 12px rgba(0,21,30,0.4);
  "><span style="transform:rotate(45deg);font-size:18px;line-height:1;">🏪</span></div>`;
}

// ─── Build the customer marker HTML ──────────────────────────────────────────
function pinIconHtml() {
  return `<div style="
    width:38px;height:38px;
    background:linear-gradient(135deg,#e53e3e,#c53030);
    border-radius:50% 50% 50% 0;
    transform:rotate(-45deg);
    display:flex;align-items:center;justify-content:center;
    border:3px solid #fff;
    box-shadow:0 4px 12px rgba(229,62,62,0.45);
  "><span style="transform:rotate(45deg);font-size:17px;line-height:1;">📍</span></div>`;
}

// ─── Main component ───────────────────────────────────────────────────────────
// Props:
//   onLocationSelect({ lat, lng, address, distanceKm, withinRadius }) — called
//   every time the user places / moves a pin.
//
export default function BookingMap({ onLocationSelect }) {
  const mapDivRef = useRef(null);
  const mapRef = useRef(null); // Leaflet map instance
  const markerRef = useRef(null); // customer pin
  const leafletRef = useRef(null); // Leaflet lib
  const debounceRef = useRef(null);

  // status: 'idle' | 'locating' | 'within' | 'outside' | 'gpserror'
  const [status, setStatus] = useState("idle");
  const [distanceKm, setDistanceKm] = useState(null);
  const [resolvedAddr, setResolvedAddr] = useState(""); // shown after pin drop
  const [addrInput, setAddrInput] = useState(""); // search box value
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const [searching, setSearching] = useState(false);
  const [mode, setMode] = useState("map"); // 'map' | 'search'

  // ── Init Leaflet once ───────────────────────────────────────────────────────
  useEffect(() => {
    // Inject Leaflet CSS if not present
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    let cancelled = false;

    (async () => {
      try {
        const L = (await import("leaflet")).default;
        if (cancelled) return;
        leafletRef.current = L;

        // Fix default icon paths (common Leaflet + bundler issue)
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });

        const container = mapDivRef.current;
        if (!container || container._leaflet_id) return;

        // ── Use CORRECTED shop coordinates (Thiruporur, not Chennai center) ──
        // SHOP_CONFIG.lat/lng in your config.js is set to Chennai city (13.0827,
        // 80.2707) but the shop address is Thiruporur OMR (≈12.7304, 80.1890).
        // Update SHOP_CONFIG in config.js to: lat: 12.7304, lng: 80.1890
        // The map and distance calc below use SHOP_CONFIG directly so once you
        // fix config.js everything will be accurate automatically.
        const SLAT = SHOP_CONFIG.lat;
        const SLNG = SHOP_CONFIG.lng;

        const map = L.map(container, {
          scrollWheelZoom: false,
          zoomControl: false,
        }).setView([SLAT, SLNG], SHOP_CONFIG.mapZoom || 13);

        L.control.zoom({ position: "bottomright" }).addTo(map);
        mapRef.current = map;

        // Tile layer
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        // Shop marker
        const shopIcon = L.divIcon({
          html: shopIconHtml(),
          iconSize: [40, 40],
          iconAnchor: [20, 40],
          className: "",
        });
        L.marker([SLAT, SLNG], { icon: shopIcon, interactive: true })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:system-ui;padding:2px 0">
               <strong style="color:#00151e;">${SHOP_CONFIG.name}</strong><br/>
               <span style="color:#666;font-size:12px;">${SHOP_CONFIG.address}</span>
             </div>`,
          );

        // Service-radius dashed circle
        L.circle([SLAT, SLNG], {
          radius: SHOP_CONFIG.serviceRadius * 1000,
          color: "#0d6e8a",
          fillColor: "#1a9bbf",
          fillOpacity: 0.06,
          weight: 2,
          dashArray: "8 5",
        }).addTo(map);

        // Click to pin
        map.on("click", async (e) => {
          await placePin(e.latlng.lat, e.latlng.lng, true);
        });
      } catch (err) {
        console.error("Leaflet init error:", err);
      }
    })();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []); // run once

  // ── Core: drop / move the customer pin ─────────────────────────────────────
  const placePin = useCallback(
    async (lat, lng, doReverse = false) => {
      const L = leafletRef.current;
      const map = mapRef.current;
      if (!L || !map) return;

      // Remove old pin
      if (markerRef.current) {
        markerRef.current.remove();
        markerRef.current = null;
      }

      const pinIcon = L.divIcon({
        html: pinIconHtml(),
        iconSize: [38, 38],
        iconAnchor: [19, 38],
        className: "",
      });

      const marker = L.marker([lat, lng], { icon: pinIcon, draggable: true })
        .addTo(map)
        .bindPopup(
          '<div style="font-family:system-ui;font-size:13px;color:#333;">Your Pickup Location<br/>' +
            '<span style="color:#888;font-size:11px;">Drag the pin to adjust</span></div>',
        )
        .openPopup();

      // Drag end → recalculate + reverse geocode
      marker.on("dragend", async (e) => {
        const { lat: dlat, lng: dlng } = e.target.getLatLng();
        const dist = computeAndSet(dlat, dlng);
        const addr = await reverseGeocode(dlat, dlng);
        setResolvedAddr(addr);
        onLocationSelect({
          lat: dlat,
          lng: dlng,
          address: addr,
          distanceKm: dist,
          withinRadius: dist <= SHOP_CONFIG.serviceRadius,
        });
      });

      markerRef.current = marker;

      const dist = computeAndSet(lat, lng);

      // Reverse geocode if requested (GPS / map click)
      let addr = resolvedAddr;
      if (doReverse) {
        addr = await reverseGeocode(lat, lng);
        setResolvedAddr(addr);
      }

      onLocationSelect({
        lat,
        lng,
        address: addr,
        distanceKm: dist,
        withinRadius: dist <= SHOP_CONFIG.serviceRadius,
      });
    },
    [onLocationSelect, resolvedAddr],
  );

  // ── Compute distance and update status state ────────────────────────────────
  function computeAndSet(lat, lng) {
    const dist = parseFloat(
      calculateDistance(lat, lng, SHOP_CONFIG.lat, SHOP_CONFIG.lng).toFixed(1),
    );
    setDistanceKm(dist);
    setStatus(dist <= SHOP_CONFIG.serviceRadius ? "within" : "outside");
    return dist;
  }

  // ── GPS detect ──────────────────────────────────────────────────────────────
  const handleGPS = () => {
    if (!navigator.geolocation) {
      setStatus("gpserror");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        const map = mapRef.current;
        if (map) map.setView([lat, lng], 16);
        await placePin(lat, lng, true); // reverse geocode fills address
      },
      (err) => {
        console.error("GPS error:", err);
        setStatus("gpserror");
      },
      { timeout: 12000, enableHighAccuracy: true },
    );
  };

  // ── Address search autocomplete ─────────────────────────────────────────────
  const handleAddrChange = (val) => {
    setAddrInput(val);
    setShowSug(true);
    clearTimeout(debounceRef.current);
    if (val.trim().length < 4) {
      setSuggestions([]);
      setSearching(false);
      return;
    }
    setSearching(true);
    debounceRef.current = setTimeout(async () => {
      const results = await forwardGeocode(val);
      setSuggestions(results.slice(0, 5));
      setSearching(false);
    }, 480);
  };

  const pickSuggestion = async (result) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    const addr = result.display_name;
    setAddrInput(addr);
    setResolvedAddr(addr);
    setSuggestions([]);
    setShowSug(false);
    const map = mapRef.current;
    if (map) map.setView([lat, lng], 16);
    await placePin(lat, lng, false); // address already known
    // override the onLocationSelect call inside placePin with the known address
    const dist = parseFloat(
      calculateDistance(lat, lng, SHOP_CONFIG.lat, SHOP_CONFIG.lng).toFixed(1),
    );
    onLocationSelect({
      lat,
      lng,
      address: addr,
      distanceKm: dist,
      withinRadius: dist <= SHOP_CONFIG.serviceRadius,
    });
  };

  const runSearch = async () => {
    if (!addrInput.trim()) return;
    setSearching(true);
    const results = await forwardGeocode(addrInput);
    setSearching(false);
    if (results.length) {
      pickSuggestion(results[0]);
    } else {
      setSuggestions([]);
      setShowSug(false);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-4">
      {/* ── Mode pill toggle ─────────────────────────────────────────────── */}
      <div className="inline-flex bg-[#f0f4f6] p-1 rounded-xl gap-1">
        {[
          { id: "map", label: "🗺️  Pin on Map" },
          { id: "search", label: "🔍  Search Address" },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setSuggestions([]);
              setShowSug(false);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 ${
              mode === m.id
                ? "bg-white text-[#00151e] shadow-sm"
                : "text-[rgba(0,21,30,0.45)] hover:text-[#00151e]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* ── Search address panel (mode === 'search') ─────────────────────── */}
      {mode === "search" && (
        <div className="relative">
          <div className="flex gap-2">
            <div className="relative flex-1">
              {/* search icon */}
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgba(0,21,30,0.35)] pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <input
                type="text"
                value={addrInput}
                onChange={(e) => handleAddrChange(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && runSearch()}
                placeholder="Type your address… e.g. Sholinganallur, Chennai"
                className="w-full pl-9 pr-10 py-3 bg-white border-2 border-[rgba(0,21,30,0.1)] rounded-xl text-sm text-[#00151e] placeholder-[rgba(0,21,30,0.3)] focus:outline-none focus:border-[#0d6e8a] focus:ring-2 focus:ring-[#1a9bbf]/20 transition-all"
              />
              {/* spinner */}
              {searching && (
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-[#0d6e8a]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              )}
            </div>
            <button
              type="button"
              onClick={runSearch}
              className="bg-[#00151e] hover:bg-[#001a26] text-white font-semibold px-5 py-3 rounded-xl text-sm transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </div>

          {/* Autocomplete dropdown */}
          {showSug && suggestions.length > 0 && (
            <div className="absolute z-[1000] left-0 right-0 top-full mt-1 bg-white border border-[rgba(0,21,30,0.1)] rounded-xl shadow-2xl overflow-hidden">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => pickSuggestion(s)}
                  className="w-full text-left px-4 py-3 text-sm text-[#00151e] hover:bg-[#e8f7fb] transition-colors border-b border-[rgba(0,21,30,0.05)] last:border-0 flex items-start gap-3"
                >
                  <span className="text-[#0d6e8a] shrink-0 mt-0.5 text-base">
                    📍
                  </span>
                  <span className="leading-snug line-clamp-2">
                    {s.display_name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── GPS button (always visible) ───────────────────────────────────── */}
      <button
        type="button"
        onClick={handleGPS}
        disabled={status === "locating"}
        className="flex items-center gap-2 text-sm font-semibold text-[#0d6e8a] hover:text-[#00151e] disabled:text-[rgba(0,21,30,0.3)] transition-colors"
      >
        {status === "locating" ? (
          <>
            <svg
              className="w-4 h-4 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Detecting your location…
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94
                3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06
                11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46
                7.48-3.77 7.94-7.94H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7
                7-7 7 3.13 7 7-3.13 7-7 7z"
              />
            </svg>
            Use my current location (auto-fill address)
          </>
        )}
      </button>

      {/* ── Resolved address display ──────────────────────────────────────── */}
      {resolvedAddr !== "" && (
        <div className="flex items-start gap-2.5 bg-[#e8f7fb] border border-[#9fd8ea] rounded-xl px-4 py-3">
          <span className="text-[#0d6e8a] shrink-0 mt-0.5">📍</span>
          <p className="text-sm text-[#00151e] leading-snug">{resolvedAddr}</p>
        </div>
      )}

      {/* ── Leaflet map ───────────────────────────────────────────────────── */}
      <div className="relative rounded-2xl overflow-hidden border border-[rgba(0,21,30,0.12)] shadow-md">
        {/* Legend overlay */}
        <div className="absolute top-3 left-3 z-[400] bg-white/90 backdrop-blur-sm border border-[rgba(0,21,30,0.08)] rounded-xl px-3 py-2.5 shadow-sm space-y-1.5 pointer-events-none">
          <div className="flex items-center gap-2 text-xs font-medium text-[#00151e]">
            <span className="w-3 h-3 rounded-full bg-[#00151e] inline-block shrink-0" />
            Our Shop
          </div>
          <div className="flex items-center gap-2 text-xs text-[rgba(0,21,30,0.6)]">
            <span className="w-3 h-3 rounded-full bg-[#e53e3e] inline-block shrink-0" />
            Your Location
          </div>
          <div className="flex items-center gap-2 text-xs text-[rgba(0,21,30,0.5)]">
            <span className="inline-block w-5 border-t-2 border-dashed border-[#0d6e8a]" />
            {SHOP_CONFIG.serviceRadius} km zone
          </div>
        </div>

        {/* Click hint — only shown when nothing is pinned yet */}
        {status === "idle" && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[400] bg-[#00151e]/75 backdrop-blur-sm text-white text-xs font-medium px-3.5 py-1.5 rounded-full pointer-events-none whitespace-nowrap">
            Click anywhere on the map to drop your pin
          </div>
        )}

        {/* Map container — Leaflet renders here */}
        <div ref={mapDivRef} style={{ height: "300px", width: "100%" }} />
      </div>

      {/* ── Distance status card ──────────────────────────────────────────── */}
      {status === "within" && (
        <div className="flex items-center gap-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <p className="text-green-800 font-semibold text-sm">
              Home Pickup Available!
            </p>
            <p className="text-green-600 text-xs mt-0.5">
              You are <strong>{distanceKm} km</strong> from our shop — within
              our {SHOP_CONFIG.serviceRadius} km service zone.
            </p>
          </div>
        </div>
      )}

      {status === "outside" && (
        <div className="flex items-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 text-amber-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732
                   4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <div>
            <p className="text-amber-800 font-semibold text-sm">
              Outside Our Pickup Zone
            </p>
            <p className="text-amber-600 text-xs mt-0.5">
              You are <strong>{distanceKm} km</strong> away — beyond our{" "}
              {SHOP_CONFIG.serviceRadius} km limit. Please select{" "}
              <strong>"Visit Shop"</strong> or contact us on WhatsApp.
            </p>
          </div>
        </div>
      )}

      {status === "gpserror" && (
        <div className="flex items-center gap-4 bg-red-50 border border-red-200 rounded-2xl p-4">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
            <svg
              className="w-5 h-5 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <div>
            <p className="text-red-700 font-semibold text-sm">
              Location Access Failed
            </p>
            <p className="text-red-500 text-xs mt-0.5">
              Could not access GPS. Click the map to pin manually, or use the
              Search Address tab above.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
