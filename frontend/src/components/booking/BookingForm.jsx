import { useState, useEffect } from "react";
import { SHOP_CONFIG } from "../../data/config";
import { buildWhatsAppMessage, sendBookingEmail } from "../../utils/helpers";
import { publicBookingApi } from "../../api/client";
import BookingMap from "./BookingMap";

// ─── Static data ──────────────────────────────────────────────────────────────

const BRANDS = [
  "Apple iPhone",
  "Samsung",
  "OnePlus",
  "Xiaomi / Redmi",
  "OPPO",
  "Vivo",
  "Realme",
  "Motorola",
  "Nokia",
  "Nothing Phone",
  "Google Pixel",
  "iQOO",
  "Poco",
  "Infinix",
  "Tecno",
  "Other",
];

const PROBLEM_TYPES = [
  { value: "Display Issue", icon: "🖥️", time: "~90 mins", fast: true },
  { value: "Battery Issue", icon: "🔋", time: "~90 mins", fast: true },
  { value: "Charging Issue", icon: "🔌", time: "~90 mins", fast: true },
  { value: "Speaker Issue", icon: "🔊", time: "~90 mins", fast: true },
  { value: "Camera Issue", icon: "📷", time: "~24 hours", fast: false },
  { value: "Water Damage", icon: "💧", time: "~24 hours", fast: false },
  { value: "Software Issue", icon: "💾", time: "~24 hours", fast: false },
  { value: "Other", icon: "🔧", time: "~24 hours", fast: false },
];

// IMPORTANT: keep this in sync with DEFAULT_TIME_SLOTS in
// backend/app/models/slot.py — the strings must match exactly
// (including the " – " en-dash separator) or slot lookups will fail.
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

const INITIAL_FORM = {
  name: "",
  phone: "",
  brand: "",
  model: "",
  problemType: "",
  description: "",
  photo: null,
  preferredTime: "",
  serviceType: "Home Pickup",
  bookingDate: new Date().toISOString().split("T")[0], // NEW — defaults to today
};

// ─── Time slot helper (client-side quick check; server re-validates) ─────────
//
// IMPORTANT: this "already passed" check only makes sense for TODAY's date.
// A slot like "9:00 AM – 11:00 AM" should never be considered "passed" for
// a future booking date just because it's currently after 11 AM today.
// So we take the selected bookingDate and only run the time comparison when
// that date is today; any future date is always considered open (the
// server's live availability, when reachable, still overrides this anyway).
function isSlotPassed(slot, bookingDate) {
  const todayStr = new Date().toISOString().split("T")[0];
  if (bookingDate && bookingDate !== todayStr) {
    // Booking date is in the future — no slot on that date has "passed".
    return false;
  }

  const endPart = slot.split("–")[1].trim();
  const [time, meridiem] = endPart.split(" ");
  let [hours, minutes] = time.split(":").map(Number);
  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  const now = new Date();
  const slotEnd = new Date();
  slotEnd.setHours(hours, minutes, 0, 0);

  return now >= slotEnd;
}

// ─── Tiny reusable sub-components ────────────────────────────────────────────

function StepBadge({ n }) {
  return (
    <span className="w-8 h-8 rounded-xl bg-[#00151e] text-white text-sm font-bold flex items-center justify-center shrink-0">
      {n}
    </span>
  );
}

function SectionCard({ children }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[rgba(0,21,30,0.08)] shadow-sm space-y-4">
      {children}
    </div>
  );
}

function FieldLabel({ text, required }) {
  return (
    <label className="block text-[#00151e] text-sm font-medium mb-1.5">
      {text}
      {required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );
}

function FieldError({ msg }) {
  if (!msg) return null;
  return (
    <p className="field-error flex items-center gap-1.5 text-red-500 text-xs mt-1.5">
      <svg
        className="w-3.5 h-3.5 shrink-0"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0
             1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
        />
      </svg>
      {msg}
    </p>
  );
}

function fieldCls(hasError) {
  return [
    "w-full px-4 py-3 rounded-xl border-2 text-sm text-[#00151e]",
    "placeholder-[rgba(0,21,30,0.3)] bg-[#fafcfd]",
    "focus:outline-none focus:ring-2 transition-all duration-200",
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-red-200"
      : "border-[rgba(0,21,30,0.1)] focus:border-[#0d6e8a] focus:ring-[#1a9bbf]/20",
  ].join(" ");
}

// ─── Main form ────────────────────────────────────────────────────────────────

export default function BookingForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [photoName, setPhotoName] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(""); // NEW — server-side errors (e.g. slot full)

  const [locationData, setLocationData] = useState(null);

  // NEW — live slot availability fetched from the backend for the chosen date
  const [serverSlots, setServerSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);

  // ── Fetch slot availability whenever the booking date changes ───────────
  // ── Fetch slot availability whenever the booking date changes, then
  //    poll every 8s so the picker reflects admin status changes and
  //    other customers' bookings without a manual refresh ─────────────
  useEffect(() => {
    let cancelled = false;

    async function fetchSlots() {
      try {
        const result = await publicBookingApi.getSlots(form.bookingDate);
        if (!cancelled) setServerSlots(result.slots);
      } catch {
        if (!cancelled) setServerSlots([]);
      }
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: shows a loading spinner while the initial fetch for this date is in flight, standard fetch-in-effect pattern
    setSlotsLoading(true);
    fetchSlots().finally(() => {
      if (!cancelled) setSlotsLoading(false);
    });

    const intervalId = setInterval(fetchSlots, 8000);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
    };
  }, [form.bookingDate]);

  // Looks up a slot's server status by name; returns null if unknown
  // (e.g. backend unreachable) — in which case we fall back to client logic.
  const getServerSlotInfo = (slotName) =>
    serverSlots.find((s) => s.time_slot === slotName) || null;

  // ── Field update helper ───────────────────────────────────────────────────
  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = () => {
    const e = {};

    if (!form.name.trim()) e.name = "Please enter your full name.";

    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.trim()))
      e.phone = "Enter a valid 10-digit Indian mobile number.";

    if (!form.brand) e.brand = "Please select your mobile brand.";

    if (!form.model.trim())
      e.model = "Please enter your device model (e.g. iPhone 14, Galaxy S23).";

    if (!form.problemType) e.problemType = "Please select the type of problem.";

    if (!form.preferredTime)
      e.preferredTime = "Please choose a preferred time slot.";

    if (form.serviceType === "Home Pickup") {
      if (!locationData) {
        e.location =
          "Please pin your pickup location on the map or search your address.";
      } else if (!locationData.withinRadius) {
        e.location =
          `Your location is ${locationData.distanceKm} km from our shop — ` +
          `beyond our ${SHOP_CONFIG.serviceRadius} km pickup zone. ` +
          `Please choose "Visit Shop" or contact us on WhatsApp.`;
      }
    }

    return e;
  };

  // ── Submit handler ────────────────────────────────────────────────────────
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setSubmitError("");

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setTimeout(() => {
        document
          .querySelector(".field-error")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
      return;
    }

    setSubmitting(true);

    const payload = {
      ...form,
      lat: locationData?.lat ?? null,
      lng: locationData?.lng ?? null,
      address: locationData?.address ?? "",
      distanceKm: locationData?.distanceKm ?? null,
    };

    try {
      // ── NEW: persist the booking to MongoDB via the backend ──────────
      // This is the only addition to the original flow. If the backend
      // rejects it (e.g. slot just got fully booked by someone else),
      // we stop here and show the error WITHOUT opening WhatsApp — so
      // the shop never gets a WhatsApp message for a slot it can't honor.
      await publicBookingApi.create({
        name: form.name,
        phone: form.phone,
        brand: form.brand,
        model: form.model,
        problem_type: form.problemType,
        description: form.description,
        service_type: form.serviceType,
        booking_date: form.bookingDate,
        time_slot: form.preferredTime,
        lat: payload.lat,
        lng: payload.lng,
        address: payload.address,
        distance_km: payload.distanceKm,
      });
    } catch (err) {
      setSubmitting(false);
      setSubmitError(
        err.message ||
          "Could not save your booking. Please try again or contact us on WhatsApp."
      );
      setTimeout(() => {
        document
          .getElementById("submit-error-banner")
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
      return;
    }

    // Fire-and-forget email placeholder (unchanged from original)
    await sendBookingEmail(payload);

    // Build pre-filled WhatsApp message — EXACT same flow as before
    const msg = buildWhatsAppMessage(payload);
    const waNum = SHOP_CONFIG.whatsapp.replace(/\s/g, "");
    const waURL = `https://wa.me/${waNum}?text=${msg}`;

    setTimeout(() => {
      setSubmitting(false);
      window.open(waURL, "_blank");
    }, 600);
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError && (
        <div
          id="submit-error-banner"
          className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4"
        >
          <svg
            className="w-5 h-5 text-red-500 shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0
                 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            />
          </svg>
          <p className="text-sm text-red-700">{submitError}</p>
        </div>
      )}

      {/* ── STEP 1 : Customer Details ─────────────────────────────────── */}
      <SectionCard>
        <div className="flex items-center gap-3">
          <StepBadge n="1" />
          <h3 className="font-semibold text-[#00151e] text-base">
            Customer Details
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <FieldLabel text="Full Name" required />
            <input
              type="text"
              className={fieldCls(!!errors.name)}
              placeholder="e.g. Ramesh"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
            <FieldError msg={errors.name} />
          </div>

          <div>
            <FieldLabel text="Mobile Number" required />
            <input
              type="tel"
              className={fieldCls(!!errors.phone)}
              placeholder="e.g. 9876543210"
              maxLength={10}
              value={form.phone}
              onChange={(e) =>
                update("phone", e.target.value.replace(/\D/g, ""))
              }
            />
            <FieldError msg={errors.phone} />
          </div>
        </div>
      </SectionCard>

      {/* ── STEP 2 : Device Information ───────────────────────────────── */}
      <SectionCard>
        <div className="flex items-center gap-3">
          <StepBadge n="2" />
          <h3 className="font-semibold text-[#00151e] text-base">
            Device Information
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <FieldLabel text="Mobile Brand" required />
            <select
              className={fieldCls(!!errors.brand)}
              value={form.brand}
              onChange={(e) => update("brand", e.target.value)}
            >
              <option value="">Select Brand…</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <FieldError msg={errors.brand} />
          </div>

          <div>
            <FieldLabel text="Mobile Model" required />
            <input
              type="text"
              className={fieldCls(!!errors.model)}
              placeholder="e.g. iPhone 14, Galaxy S23"
              value={form.model}
              onChange={(e) => update("model", e.target.value)}
            />
            <FieldError msg={errors.model} />
          </div>
        </div>

        <div>
          <FieldLabel text="Problem Type" required />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-1">
            {PROBLEM_TYPES.map((pt) => {
              const active = form.problemType === pt.value;
              return (
                <button
                  key={pt.value}
                  type="button"
                  onClick={() => update("problemType", pt.value)}
                  className={[
                    "flex flex-col items-center gap-2 p-3.5 rounded-xl border-2 text-center transition-all duration-150",
                    active
                      ? "border-[#00151e] bg-[#e0f4f8] shadow-sm"
                      : "border-[rgba(0,21,30,0.1)] bg-[#fafcfd] hover:border-[rgba(0,21,30,0.25)] hover:bg-[#f0f8fb]",
                  ].join(" ")}
                >
                  <span className="text-2xl">{pt.icon}</span>
                  <span
                    className={`text-xs font-medium leading-tight ${
                      active ? "text-[#00151e]" : "text-[rgba(0,21,30,0.55)]"
                    }`}
                  >
                    {pt.value}
                  </span>
                  <span
                    className={[
                      "text-[10px] font-semibold px-2 py-0.5 rounded-full",
                      pt.fast
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700",
                    ].join(" ")}
                  >
                    ⏱ {pt.time}
                  </span>
                </button>
              );
            })}
          </div>
          <FieldError msg={errors.problemType} />
        </div>

        <div>
          <FieldLabel text="Problem Description" />
          <textarea
            className={`${fieldCls(false)} resize-none`}
            placeholder="Describe the issue… e.g. screen cracked after a drop, touch not working on the left side"
            rows={3}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </div>

        <div>
          <FieldLabel text="Damage Photo (optional)" />
          <input
            type="file"
            accept="image/*"
            id="damage-photo"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                update("photo", file);
                setPhotoName(file.name);
              }
            }}
          />
          <label
            htmlFor="damage-photo"
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-dashed border-[rgba(0,21,30,0.18)] bg-[#f0f8fb] hover:bg-[#e0f4f8] hover:border-[#0d6e8a] cursor-pointer transition-all duration-150"
          >
            <span className="text-xl">📎</span>
            <span className="text-sm text-[rgba(0,21,30,0.55)] truncate">
              {photoName || "Click to upload a photo of the damage"}
            </span>
          </label>
        </div>
      </SectionCard>

      {/* ── STEP 3 : Service Preferences ─────────────────────────────── */}
      <SectionCard>
        <div className="flex items-center gap-3">
          <StepBadge n="3" />
          <h3 className="font-semibold text-[#00151e] text-base">
            Service Preferences
          </h3>
        </div>

        <div>
          <FieldLabel text="Service Type" required />
          <div className="grid grid-cols-2 gap-3 mt-1">
            {[
              { type: "Home Pickup", icon: "🏠", sub: "We come to you" },
              { type: "Visit Shop", icon: "🏪", sub: "You visit us" },
            ].map(({ type, icon, sub }) => {
              const active = form.serviceType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    update("serviceType", type);
                    if (type === "Visit Shop") {
                      setErrors((prev) => ({ ...prev, location: "" }));
                    }
                  }}
                  className={[
                    "flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-150",
                    active
                      ? "border-[#00151e] bg-[#e0f4f8] shadow-sm"
                      : "border-[rgba(0,21,30,0.1)] hover:border-[rgba(0,21,30,0.25)]",
                  ].join(" ")}
                >
                  <span className="text-2xl">{icon}</span>
                  <div className="text-left">
                    <p
                      className={`font-semibold text-sm ${
                        active ? "text-[#00151e]" : "text-[rgba(0,21,30,0.75)]"
                      }`}
                    >
                      {type}
                    </p>
                    <p className="text-xs text-[rgba(0,21,30,0.45)]">{sub}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* NEW — Booking Date picker (required by backend; was implicit "today" before) */}
        <div>
          <FieldLabel text="Booking Date" required />
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.bookingDate}
            onChange={(e) => {
              // Changing the date can flip which slots are valid (e.g. a
              // slot that was "passed" for today may now be open for a
              // future date, or vice versa if switching back to today) —
              // so clear any previously selected time slot to force a
              // fresh, correct choice.
              update("bookingDate", e.target.value);
              update("preferredTime", "");
            }}
            className={fieldCls(false)}
          />
        </div>

        <div>
          <FieldLabel text="Preferred Time Slot" required />

          <div className="flex items-center gap-4 mb-2 mt-1">
            <span className="flex items-center gap-1.5 text-[11px] text-[rgba(0,21,30,0.45)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#e0f4f8] border border-[#00151e] inline-block" />
              Available
            </span>
            <span className="flex items-center gap-1.5 text-[11px] text-[rgba(0,21,30,0.45)]">
              <span className="w-2.5 h-2.5 rounded-full bg-[rgba(0,21,30,0.06)] border border-[rgba(0,21,30,0.12)] inline-block" />
              Unavailable
            </span>
            {slotsLoading && (
              <span className="text-[11px] text-[rgba(0,21,30,0.4)] flex items-center gap-1">
                <svg
                  className="w-3 h-3 animate-spin"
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
                Checking availability…
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-1">
            {TIME_SLOTS.map((slot) => {
              const active = form.preferredTime === slot;

              // Prefer the server's live status; fall back to client-side
              // time-passed check (which is date-aware — see isSlotPassed)
              // if the server hasn't responded yet.
              const serverInfo = getServerSlotInfo(slot);
              const passed = serverInfo
                ? serverInfo.status !== "Open"
                : isSlotPassed(slot, form.bookingDate);

              const unavailableReason = serverInfo
                ? serverInfo.status === "Fully Booked"
                  ? "Fully booked"
                  : serverInfo.status === "Closed"
                  ? "Closed"
                  : null
                : null;

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={passed}
                  onClick={() => !passed && update("preferredTime", slot)}
                  className={[
                    "py-2.5 px-3 rounded-xl border-2 text-xs font-medium text-center transition-all duration-150",
                    passed
                      ? "border-[rgba(0,21,30,0.06)] bg-[rgba(0,21,30,0.03)] text-[rgba(0,21,30,0.25)] cursor-not-allowed"
                      : active
                      ? "border-[#00151e] bg-[#e0f4f8] text-[#00151e] shadow-sm"
                      : "border-[rgba(0,21,30,0.1)] text-[rgba(0,21,30,0.55)] hover:border-[rgba(0,21,30,0.25)] hover:bg-[#f0f8fb]",
                  ].join(" ")}
                >
                  <span className="block">{slot}</span>
                  {passed ? (
                    <span className="block text-[10px] mt-0.5 text-[rgba(0,21,30,0.3)]">
                      🚫 {unavailableReason || "Unavailable"}
                    </span>
                  ) : (
                    <span className="block text-[10px] mt-0.5 text-green-600">
                      ✅ Available
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <FieldError msg={errors.preferredTime} />
        </div>
      </SectionCard>

      {/* ── STEP 4 : Pickup Location (Home Pickup only) ───────────────── */}
      {form.serviceType === "Home Pickup" && (
        <SectionCard>
          <div className="flex items-center gap-3">
            <StepBadge n="4" />
            <h3 className="font-semibold text-[#00151e] text-base">
              Your Pickup Location
            </h3>
          </div>

          <p className="text-[rgba(0,21,30,0.5)] text-sm -mt-2 leading-relaxed">
            Use GPS to auto-detect (address fills automatically), search your
            address, or click the map to drop a pin. We accept bookings within{" "}
            <strong className="text-[#00151e]">
              {SHOP_CONFIG.serviceRadius} km
            </strong>{" "}
            of our shop.
          </p>

          <BookingMap onLocationSelect={setLocationData} />

          <FieldError msg={errors.location} />
        </SectionCard>
      )}

      {/* ── Submit ────────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-br from-[#001018] to-[#00151e] rounded-2xl p-6 text-center shadow-xl">
        <h3 className="text-white font-semibold text-base mb-1">
          Ready to Book?
        </h3>
        <p className="text-[rgba(255,255,255,0.5)] text-sm mb-5">
          Clicking below will save your booking and open WhatsApp with the
          details pre-filled.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className={[
            "w-full font-bold py-4 rounded-xl text-base flex items-center justify-center gap-3",
            "transition-all duration-200 shadow-lg",
            submitting
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-[#25D366] hover:bg-[#1da851] active:bg-[#168a40] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0",
            "text-white",
          ].join(" ")}
        >
          {submitting ? (
            <>
              <svg
                className="w-5 h-5 animate-spin"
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
              Saving your booking…
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15
                  -.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463
                  -2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606
                  .134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371
                  -.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51
                  -.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016
                  -1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077
                  4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085
                  1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198
                  -.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214
                  -3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45
                  4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825
                  0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297
                  A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547
                  4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448
                  h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
                />
              </svg>
              Submit &amp; Open WhatsApp
            </>
          )}
        </button>
      </div>
    </form>
  );
}
