import { useEffect, useRef, useState } from "react";

/**
 * HowItWorksDemo
 * Self-playing, looping animated mock-up of the full 4-step booking form.
 * Nothing here is a video — it's text state + CSS transitions on a timeline,
 * with the inner panel auto-scrolling to follow the "cursor" like a real
 * screen recording would. Drop <HowItWorksDemo /> anywhere in your page.
 */

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

const PROBLEMS = [
  {
    key: "display",
    label: "Display Issue",
    icon: "💻",
    time: "~90 mins",
    tier: "fast",
  },
  {
    key: "battery",
    label: "Battery Issue",
    icon: "🔋",
    time: "~90 mins",
    tier: "fast",
  },
  {
    key: "charging",
    label: "Charging Issue",
    icon: "🔌",
    time: "~90 mins",
    tier: "fast",
  },
  {
    key: "speaker",
    label: "Speaker Issue",
    icon: "🔊",
    time: "~90 mins",
    tier: "fast",
  },
  {
    key: "camera",
    label: "Camera Issue",
    icon: "📷",
    time: "~24 hours",
    tier: "slow",
  },
  {
    key: "water",
    label: "Water Damage",
    icon: "💧",
    time: "~24 hours",
    tier: "slow",
  },
  {
    key: "software",
    label: "Software Issue",
    icon: "💾",
    time: "~24 hours",
    tier: "slow",
  },
  { key: "other", label: "Other", icon: "🔧", time: "~24 hours", tier: "slow" },
];

const TIME_SLOTS = [
  "9:00 AM – 10:00 AM",
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "1:00 PM – 2:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
  "4:00 PM – 5:00 PM",
  "5:00 PM – 6:00 PM",
  "6:00 PM – 7:00 PM",
];

// Walk the offsetParent chain to get a position relative to `root`,
// independent of current scroll position (so it works inside a scrolling panel).
function getRelativeOffset(el, root) {
  let x = 0,
    y = 0,
    node = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return { x, y };
}

export default function HowItWorksDemo() {
  const scrollRef = useRef(null); // scrollable + positioned root for the cursor
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const brandRef = useRef(null);
  const modelRef = useRef(null);
  const descRef = useRef(null);
  const homeCardRef = useRef(null);
  const locUseGpsRef = useRef(null);
  const problemRefs = useRef({});
  const slotRefs = useRef({});

  const mountedRef = useRef(true);

  const [values, setValues] = useState({
    name: "",
    phone: "",
    brand: "",
    model: "",
    desc: "",
  });
  const [activeField, setActiveField] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showMarker, setShowMarker] = useState(false);
  const [cursor, setCursor] = useState({
    x: 0,
    y: 0,
    visible: false,
    clicking: false,
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    runLoop();
    return () => {
      mountedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function moveCursor(ref, { click = false } = {}) {
    if (!mountedRef.current || !ref.current || !scrollRef.current) return;
    const container = scrollRef.current;
    // Scroll ONLY the inner panel — never the page. scrollIntoView() bubbles
    // to every scrollable ancestor (including the page), which is what was
    // hijacking the user's scroll. Manual scrollTo on the container avoids that.
    const { y: relY } = getRelativeOffset(ref.current, container);
    const target = Math.max(
      0,
      Math.min(
        container.scrollHeight - container.clientHeight,
        relY - container.clientHeight / 2 + ref.current.offsetHeight / 2
      )
    );
    container.scrollTo({ top: target, behavior: "smooth" });
    await sleep(480);
    if (!mountedRef.current) return;
    const { x, y } = getRelativeOffset(ref.current, container);
    const cx = x + Math.min(26, ref.current.offsetWidth / 2);
    const cy = y + ref.current.offsetHeight / 2;
    setCursor({ x: cx, y: cy, visible: true, clicking: false });
    await sleep(480);
    if (click && mountedRef.current) {
      setCursor((c) => ({ ...c, clicking: true }));
      await sleep(200);
      if (mountedRef.current) setCursor((c) => ({ ...c, clicking: false }));
      await sleep(150);
    }
  }

  async function typeInto(key, text) {
    setActiveField(key);
    for (let i = 1; i <= text.length; i++) {
      if (!mountedRef.current) return;
      setValues((v) => ({ ...v, [key]: text.slice(0, i) }));
      await sleep(36);
    }
    await sleep(320);
  }

  async function playSequence() {
    // Step 1 — Customer Details
    await moveCursor(nameRef);
    await typeInto("name", "Rajesh Kumar");

    await moveCursor(phoneRef);
    await typeInto("phone", "9876543210");

    // Step 2 — Device Information
    await moveCursor(brandRef, { click: true });
    if (!mountedRef.current) return;
    setActiveField("brand");
    setValues((v) => ({ ...v, brand: "Samsung" }));
    await sleep(420);

    await moveCursor(modelRef);
    await typeInto("model", "Galaxy S23");

    await moveCursor(problemRefs.current.battery, { click: true });
    if (!mountedRef.current) return;
    setSelectedProblem("battery");
    await sleep(380);

    await moveCursor(descRef);
    await typeInto(
      "desc",
      "Battery drains fast, phone gets hot while charging"
    );

    // Step 3 — Service Preferences
    await moveCursor(homeCardRef, { click: true });
    if (!mountedRef.current) return;
    setSelectedService("home");
    await sleep(380);

    await moveCursor(slotRefs.current["11:00 AM – 12:00 PM"], { click: true });
    if (!mountedRef.current) return;
    setSelectedSlot("11:00 AM – 12:00 PM");
    await sleep(380);

    // Step 4 — Pickup Location
    await moveCursor(locUseGpsRef, { click: true });
    if (!mountedRef.current) return;
    setShowMarker(true);
    await sleep(900);

    if (!mountedRef.current) return;
    setActiveField(null);
    setSuccess(true);
    await sleep(2200);
  }

  async function runLoop() {
    while (mountedRef.current) {
      await playSequence();
      if (!mountedRef.current) break;
      setValues({ name: "", phone: "", brand: "", model: "", desc: "" });
      setSelectedProblem(null);
      setSelectedService(null);
      setSelectedSlot(null);
      setShowMarker(false);
      setSuccess(false);
      setActiveField(null);
      setCursor((c) => ({ ...c, visible: false }));
      if (scrollRef.current)
        scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
      await sleep(900);
    }
  }

  return (
    <>
      <style>{`
        .hiw-wrap { width: 100%; max-width: 460px; margin: 0 auto; }
        .hiw-card {
          position: relative;
          background: #faf9f2;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0,21,30,0.22);
        }
        .hiw-titlebar {
          background: #00151e;
          padding: 12px 18px;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .hiw-dots { display: flex; gap: 6px; flex-shrink: 0; }
        .hiw-dot { width: 9px; height: 9px; border-radius: 50%; }
        .hiw-dot.red { background: #ff5f57; }
        .hiw-dot.yellow { background: #febc2e; }
        .hiw-dot.green { background: #28c840; }
        .hiw-titletext {
          color: #FFFDD0; font-size: 0.66rem; font-weight: 800;
          letter-spacing: 0.1em; text-transform: uppercase;
        }
        .hiw-scroll {
          position: relative;
          height: 480px;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 16px 16px 24px;
          scrollbar-width: thin;
        }
        .hiw-section {
          background: #fff;
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 14px;
          box-shadow: 0 1px 0 rgba(0,0,0,0.04);
        }
        .hiw-section-head {
          display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
        }
        .hiw-badge-num {
          width: 22px; height: 22px; border-radius: 50%;
          background: #00151e; color: #FFFDD0;
          font-size: 0.7rem; font-weight: 800;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .hiw-section-title { font-size: 0.85rem; font-weight: 800; color: #00151e; }
        .hiw-row { display: flex; gap: 10px; margin-bottom: 12px; }
        .hiw-row:last-child { margin-bottom: 0; }
        .hiw-field { flex: 1; min-width: 0; }
        .hiw-label {
          font-size: 0.62rem; font-weight: 700; letter-spacing: 0.04em;
          color: #20242a; margin-bottom: 5px;
        }
        .hiw-req { color: #e8403a; }
        .hiw-input {
          height: 36px; border-radius: 10px; border: 1.4px solid #e3e6ea;
          background: #f9fafb; padding: 0 11px; display: flex; align-items: center;
          font-size: 0.76rem; color: #00151e; font-weight: 600;
          transition: border-color .2s, box-shadow .2s;
          white-space: nowrap; overflow: hidden;
        }
        .hiw-input.active { border-color: #00151e; box-shadow: 0 0 0 3px rgba(0,21,30,0.07); }
        .hiw-input.placeholder { color: #aab1ba; font-weight: 500; }
        .hiw-caret {
          display: inline-block; width: 1.4px; height: 13px; background: #00151e;
          margin-left: 2px; animation: hiwBlink .9s steps(1) infinite; vertical-align: middle;
        }
        @keyframes hiwBlink { 50% { opacity: 0; } }
        .hiw-problem-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; margin-top: 8px;
        }
        .hiw-problem {
          border: 1.4px solid #e3e6ea; background: #f9fafb; border-radius: 10px;
          padding: 8px 3px; display: flex; flex-direction: column; align-items: center; gap: 3px;
          transition: border-color .2s, background .2s;
        }
        .hiw-problem-icon { font-size: 0.85rem; }
        .hiw-problem-label { font-size: 0.52rem; font-weight: 700; color: #4b525c; text-align: center; line-height: 1.15; }
        .hiw-problem-time {
          font-size: 0.46rem; font-weight: 800; padding: 1px 5px; border-radius: 999px; margin-top: 1px;
        }
        .hiw-problem-time.fast { background: rgba(46,160,67,0.14); color: #1f7a32; }
        .hiw-problem-time.slow { background: rgba(245,166,35,0.18); color: #92600b; }
        .hiw-problem.selected { border-color: #00151e; background: rgba(0,21,30,0.05); }
        .hiw-textarea {
          min-height: 50px; border-radius: 10px; border: 1.4px solid #e3e6ea;
          background: #f9fafb; padding: 8px 11px; font-size: 0.74rem; color: #00151e;
          font-weight: 600; line-height: 1.3; margin-top: 8px;
        }
        .hiw-textarea.active { border-color: #00151e; box-shadow: 0 0 0 3px rgba(0,21,30,0.07); }
        .hiw-service-row { display: flex; gap: 10px; }
        .hiw-service-card {
          flex: 1; border: 1.6px solid #e3e6ea; background: #f9fafb; border-radius: 12px;
          padding: 12px; display: flex; align-items: center; gap: 10px;
          transition: border-color .2s, background .2s;
        }
        .hiw-service-card.selected { border-color: #00151e; background: rgba(0,21,30,0.05); }
        .hiw-service-icon { font-size: 1.1rem; }
        .hiw-service-title { font-size: 0.72rem; font-weight: 800; color: #00151e; }
        .hiw-service-sub { font-size: 0.6rem; color: #8a9099; margin-top: 1px; }
        .hiw-slot-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 7px; margin-top: 8px; }
        .hiw-slot {
          border: 1.4px solid #e3e6ea; background: #f9fafb; border-radius: 9px;
          padding: 8px; font-size: 0.62rem; font-weight: 700; color: #4b525c; text-align: center;
          transition: border-color .2s, background .2s;
        }
        .hiw-slot.selected { border-color: #00151e; background: rgba(0,21,30,0.05); color: #00151e; }
        .hiw-loc-desc { font-size: 0.66rem; color: #6c7480; line-height: 1.4; margin-bottom: 10px; }
        .hiw-loc-tabs { display: flex; gap: 8px; margin-bottom: 10px; }
        .hiw-loc-tab {
          flex: 1; border: 1.4px solid #e3e6ea; background: #f9fafb; border-radius: 9px;
          padding: 7px; font-size: 0.62rem; font-weight: 700; color: #4b525c; text-align: center;
        }
        .hiw-loc-tab.active { border-color: #00151e; background: rgba(0,21,30,0.05); color: #00151e; }
        .hiw-gps-link {
          font-size: 0.66rem; font-weight: 700; color: #1f6fb2; margin-bottom: 10px;
          display: flex; align-items: center; gap: 6px; cursor: default;
        }
        .hiw-map {
          position: relative; height: 130px; border-radius: 10px; overflow: hidden;
          background: #e7e9ec;
        }
        .hiw-map-road {
          position: absolute; background: #fff;
        }
        .hiw-map-legend {
          position: absolute; top: 6px; left: 6px; background: #fff; border-radius: 7px;
          padding: 5px 7px; font-size: 0.5rem; font-weight: 700; color: #3a414a;
          box-shadow: 0 2px 6px rgba(0,0,0,0.12); display: flex; flex-direction: column; gap: 2px;
        }
        .hiw-map-marker {
          position: absolute; left: 50%; top: 50%;
          transform: translate(-50%, -100%) scale(0);
          opacity: 0;
          transition: transform .45s cubic-bezier(.34,1.56,.64,1), opacity .25s;
        }
        .hiw-map-marker.show { transform: translate(-50%, -100%) scale(1); opacity: 1; }
        .hiw-cursor {
          position: absolute; top: 0; left: 0; width: 20px; height: 20px;
          pointer-events: none; opacity: 0;
          transition: transform .48s cubic-bezier(.4,0,.2,1), opacity .25s;
          transform: translate(-2px,-2px); z-index: 30;
        }
        .hiw-cursor.visible { opacity: 1; }
        .hiw-cursor.clicking .hiw-cursor-ring { transform: scale(1.6); opacity: 0; }
        .hiw-cursor-ring {
          position: absolute; inset: -6px; border-radius: 50%;
          background: rgba(0,21,30,0.18); transition: transform .25s ease-out, opacity .25s ease-out;
        }
        .hiw-success-overlay {
          position: absolute; inset: 0; background: rgba(250,249,242,0.97);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 10px; opacity: 0; pointer-events: none; transition: opacity .3s; z-index: 40;
        }
        .hiw-success-overlay.show { opacity: 1; }
        .hiw-success-check {
          width: 52px; height: 52px; border-radius: 50%; background: #2ea043;
          display: flex; align-items: center; justify-content: center;
        }
        .hiw-success-text { font-size: 0.85rem; font-weight: 800; color: #00151e; }
      `}</style>

      <div className="hiw-wrap">
        <div className="hiw-card">
          <div className="hiw-titlebar">
            <div className="hiw-dots">
              <span className="hiw-dot red" />
              <span className="hiw-dot yellow" />
              <span className="hiw-dot green" />
            </div>
            <span className="hiw-titletext">Book Doorstep Pickup</span>
          </div>

          <div className="hiw-scroll" ref={scrollRef}>
            {/* Section 1 — Customer Details */}
            <div className="hiw-section">
              <div className="hiw-section-head">
                <span className="hiw-badge-num">1</span>
                <span className="hiw-section-title">Customer Details</span>
              </div>
              <div className="hiw-row">
                <div className="hiw-field">
                  <div className="hiw-label">
                    Full Name <span className="hiw-req">*</span>
                  </div>
                  <div
                    ref={nameRef}
                    className={`hiw-input ${
                      activeField === "name" ? "active" : ""
                    } ${!values.name ? "placeholder" : ""}`}
                  >
                    {values.name || "e.g. Ramesh"}
                    {activeField === "name" && <span className="hiw-caret" />}
                  </div>
                </div>
                <div className="hiw-field">
                  <div className="hiw-label">
                    Mobile Number <span className="hiw-req">*</span>
                  </div>
                  <div
                    ref={phoneRef}
                    className={`hiw-input ${
                      activeField === "phone" ? "active" : ""
                    } ${!values.phone ? "placeholder" : ""}`}
                  >
                    {values.phone || "e.g. 9876543210"}
                    {activeField === "phone" && <span className="hiw-caret" />}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 — Device Information */}
            <div className="hiw-section">
              <div className="hiw-section-head">
                <span className="hiw-badge-num">2</span>
                <span className="hiw-section-title">Device Information</span>
              </div>
              <div className="hiw-row">
                <div className="hiw-field">
                  <div className="hiw-label">
                    Mobile Brand <span className="hiw-req">*</span>
                  </div>
                  <div
                    ref={brandRef}
                    className={`hiw-input ${
                      activeField === "brand" ? "active" : ""
                    } ${!values.brand ? "placeholder" : ""}`}
                  >
                    {values.brand || "Select Brand…"}
                  </div>
                </div>
                <div className="hiw-field">
                  <div className="hiw-label">
                    Mobile Model <span className="hiw-req">*</span>
                  </div>
                  <div
                    ref={modelRef}
                    className={`hiw-input ${
                      activeField === "model" ? "active" : ""
                    } ${!values.model ? "placeholder" : ""}`}
                  >
                    {values.model || "e.g. iPhone 14, Galaxy S23"}
                    {activeField === "model" && <span className="hiw-caret" />}
                  </div>
                </div>
              </div>

              <div className="hiw-label" style={{ marginTop: 4 }}>
                Problem Type <span className="hiw-req">*</span>
              </div>
              <div className="hiw-problem-grid">
                {PROBLEMS.map((p) => (
                  <div
                    key={p.key}
                    ref={(el) => (problemRefs.current[p.key] = el)}
                    className={`hiw-problem ${
                      selectedProblem === p.key ? "selected" : ""
                    }`}
                  >
                    <span className="hiw-problem-icon">{p.icon}</span>
                    <span className="hiw-problem-label">{p.label}</span>
                    <span className={`hiw-problem-time ${p.tier}`}>
                      ⏱ {p.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="hiw-label" style={{ marginTop: 12 }}>
                Problem Description
              </div>
              <div
                ref={descRef}
                className={`hiw-textarea ${
                  activeField === "desc" ? "active" : ""
                }`}
              >
                {values.desc || (
                  <span style={{ color: "#aab1ba", fontWeight: 500 }}>
                    Describe the issue… e.g. screen cracked after a drop
                  </span>
                )}
                {activeField === "desc" && <span className="hiw-caret" />}
              </div>
            </div>

            {/* Section 3 — Service Preferences */}
            <div className="hiw-section">
              <div className="hiw-section-head">
                <span className="hiw-badge-num">3</span>
                <span className="hiw-section-title">Service Preferences</span>
              </div>
              <div className="hiw-label">
                Service Type <span className="hiw-req">*</span>
              </div>
              <div className="hiw-service-row" style={{ marginBottom: 14 }}>
                <div
                  ref={homeCardRef}
                  className={`hiw-service-card ${
                    selectedService === "home" ? "selected" : ""
                  }`}
                >
                  <span className="hiw-service-icon">🏠</span>
                  <div>
                    <div className="hiw-service-title">Home Pickup</div>
                    <div className="hiw-service-sub">We come to you</div>
                  </div>
                </div>
                <div
                  className={`hiw-service-card ${
                    selectedService === "shop" ? "selected" : ""
                  }`}
                >
                  <span className="hiw-service-icon">🏬</span>
                  <div>
                    <div className="hiw-service-title">Visit Shop</div>
                    <div className="hiw-service-sub">You visit us</div>
                  </div>
                </div>
              </div>

              <div className="hiw-label">
                Preferred Time Slot <span className="hiw-req">*</span>
              </div>
              <div className="hiw-slot-grid">
                {TIME_SLOTS.map((slot) => (
                  <div
                    key={slot}
                    ref={(el) => (slotRefs.current[slot] = el)}
                    className={`hiw-slot ${
                      selectedSlot === slot ? "selected" : ""
                    }`}
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4 — Pickup Location */}
            <div className="hiw-section" style={{ marginBottom: 0 }}>
              <div className="hiw-section-head">
                <span className="hiw-badge-num">4</span>
                <span className="hiw-section-title">Your Pickup Location</span>
              </div>
              <div className="hiw-loc-desc">
                Use GPS to auto-detect, search your address, or click the map to
                drop a pin. We accept bookings within <strong>12 km</strong> of
                our shop.
              </div>
              <div className="hiw-loc-tabs">
                <div className="hiw-loc-tab active">📌 Pin on Map</div>
                <div className="hiw-loc-tab">🔍 Search Address</div>
              </div>
              <div ref={locUseGpsRef} className="hiw-gps-link">
                📍 Use my current location (auto-fill address)
              </div>

              <div className="hiw-map">
                <div
                  className="hiw-map-road"
                  style={{
                    top: 0,
                    bottom: 0,
                    left: "55%",
                    width: 14,
                    transform: "skewX(-8deg)",
                  }}
                />
                <div
                  className="hiw-map-road"
                  style={{ left: 0, right: 0, top: "70%", height: 8 }}
                />
                <div className="hiw-map-legend">
                  <span>⚫ Our Shop</span>
                  <span>🔴 Your Location</span>
                  <span>┄ 12 km zone</span>
                </div>
                <div className={`hiw-map-marker ${showMarker ? "show" : ""}`}>
                  <svg width="26" height="34" viewBox="0 0 26 34" fill="none">
                    <path
                      d="M13 0C5.8 0 0 5.8 0 13c0 9.5 13 21 13 21s13-11.5 13-21C26 5.8 20.2 0 13 0z"
                      fill="#00151e"
                    />
                    <circle cx="13" cy="13" r="5.5" fill="#FFFDD0" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Cursor lives inside the scroll container so it scrolls with content */}
            <div
              className={`hiw-cursor ${cursor.visible ? "visible" : ""} ${
                cursor.clicking ? "clicking" : ""
              }`}
              style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
            >
              <div className="hiw-cursor-ring" />
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                <path
                  d="M2 2l7.5 17 2-7 7-2L2 2z"
                  fill="#00151e"
                  stroke="#FFFDD0"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className={`hiw-success-overlay ${success ? "show" : ""}`}>
            <div className="hiw-success-check">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12l5 5 9-9"
                  stroke="#fff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="hiw-success-text">Pickup Booked Successfully!</div>
          </div>
        </div>
      </div>
    </>
  );
}
