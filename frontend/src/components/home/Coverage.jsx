import { useEffect } from "react";
import { SHOP_CONFIG } from "../../data/config";

// Areas within ~12 km of Thiruporur OMR (Kannagapattu)
const areas = [
  { name: "Thiruporur", note: "Shop Location" },
  { name: "Kelambakkam", note: "" },
  { name: "Siruseri", note: "" },
  { name: "Navalur", note: "" },
  { name: "Padur", note: "" },
  { name: "Thaiyur", note: "" },
  { name: "Pudupakkam", note: "" },
  { name: "Thiruvidanthai", note: "" },
  { name: "Mamallapuram", note: "" },
  { name: "Kovalam", note: "" },
  { name: "Muttukadu", note: "" },
  { name: "Egattur", note: "" },
  { name: "Manamai", note: "" },
];

export default function Coverage() {
  useEffect(() => {
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(link);
    }

    let map;

    const initMap = async () => {
      try {
        const L = (await import("leaflet")).default;

        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
          iconUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
          shadowUrl:
            "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });

        const container = document.getElementById("coverage-map");
        if (!container || container._leaflet_id) return;

        // ── IMPORTANT: update SHOP_CONFIG.lat/lng in config.js to
        //   lat: 12.7304, lng: 80.1890  (Thiruporur OMR, Kannagapattu)
        // The map reads these values directly from SHOP_CONFIG.
        map = L.map("coverage-map", {
          zoomControl: true,
          scrollWheelZoom: false,
        }).setView([SHOP_CONFIG.lat, SHOP_CONFIG.lng], 12);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(map);

        // Shop marker — teardrop style
        const shopIcon = L.divIcon({
          html: `<div style="
            width:40px;height:40px;
            background:linear-gradient(135deg,#00151e,#0d6e8a);
            border-radius:50% 50% 50% 0;
            transform:rotate(-45deg);
            display:flex;align-items:center;justify-content:center;
            border:3px solid #fff;
            box-shadow:0 4px 12px rgba(0,21,30,0.4);
          "><span style="transform:rotate(45deg);font-size:18px;line-height:1;">🏪</span></div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 40],
          className: "",
        });

        L.marker([SHOP_CONFIG.lat, SHOP_CONFIG.lng], { icon: shopIcon })
          .addTo(map)
          .bindPopup(
            `<div style="font-family:system-ui;padding:2px 0">
               <strong style="color:#00151e;">${SHOP_CONFIG.name}</strong><br/>
               <span style="color:#666;font-size:12px;">${SHOP_CONFIG.address}</span>
             </div>`,
          );

        // Service radius circle
        L.circle([SHOP_CONFIG.lat, SHOP_CONFIG.lng], {
          radius: SHOP_CONFIG.serviceRadius * 1000,
          color: "#0d6e8a",
          fillColor: "#1a9bbf",
          fillOpacity: 0.1,
          weight: 2,
          dashArray: "8 5",
        }).addTo(map);
      } catch (err) {
        console.error("Coverage map init error:", err);
      }
    };

    initMap();

    return () => {
      if (map) map.remove();
    };
  }, []);

  return (
    <section id="coverage" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block bg-[#b8dfe8] text-[rgba(0,21,30,0.75)] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide">
            SERVICE COVERAGE
          </span>
          <h2 className="section-title">Areas We Serve</h2>
          <p className="section-subtitle mx-auto text-center">
            Free home pickup and delivery within {SHOP_CONFIG.serviceRadius} km
            of our shop in Thiruporur, OMR.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <div className="reveal">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[rgba(0,21,30,0.1)]">
              {/* Legend */}
              <div className="absolute top-3 left-3 z-[400] bg-white/90 backdrop-blur-sm border border-[rgba(0,21,30,0.08)] rounded-xl px-3 py-2.5 shadow-sm space-y-1.5 pointer-events-none">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00151e]">
                  <span className="w-3 h-3 rounded-full bg-[#00151e] inline-block shrink-0" />
                  Our Shop (Thiruporur)
                </div>
                <div className="flex items-center gap-2 text-xs text-[rgba(0,21,30,0.55)]">
                  <span className="inline-block w-5 border-t-2 border-dashed border-[#0d6e8a]" />
                  {SHOP_CONFIG.serviceRadius} km service zone
                </div>
              </div>

              <div
                id="coverage-map"
                className="w-full"
                style={{ height: "380px" }}
              />
            </div>
            <p className="text-[rgba(0,21,30,0.5)] text-xs mt-2 text-center">
              🟦 Shaded area = Free home pickup &amp; delivery zone (
              {SHOP_CONFIG.serviceRadius} km)
            </p>
          </div>

          {/* Area list */}
          <div className="reveal-right">
            <h3 className="font-semibold text-[#00151e] text-lg mb-1">
              Covered Areas near Thiruporur OMR
            </h3>
            <p className="text-[rgba(0,21,30,0.5)] text-sm mb-4">
              All locations within {SHOP_CONFIG.serviceRadius} km of our shop
            </p>

            <div className="grid grid-cols-2 gap-2 mb-6">
              {areas.map((area) => (
                <div
                  key={area.name}
                  className="flex items-center gap-2 text-[rgba(0,21,30,0.8)] text-sm py-2 px-3 bg-[#e0f4f8] rounded-xl hover:bg-[#b8dfe8] transition-colors"
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${area.note ? "bg-[#0d6e8a]" : "bg-[#00151e]"}`}
                  />
                  <span className="font-medium">{area.name}</span>
                  {area.note && (
                    <span className="ml-auto text-[10px] font-semibold text-[#0d6e8a] bg-white px-1.5 py-0.5 rounded-md shrink-0">
                      {area.note}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Outside area notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <span className="text-2xl shrink-0">📍</span>
                <div>
                  <h4 className="font-semibold text-amber-800 text-sm mb-1">
                    Outside Our Pickup Zone?
                  </h4>
                  <p className="text-amber-700 text-xs leading-relaxed">
                    If you're more than {SHOP_CONFIG.serviceRadius} km away, you
                    can still visit our shop in Thiruporur or contact us on
                    WhatsApp — we'll find a way to help!
                  </p>
                  <a
                    href={`https://wa.me/${SHOP_CONFIG.whatsapp.replace(/\s/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2.5 text-xs font-semibold text-[#25D366] hover:underline"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
