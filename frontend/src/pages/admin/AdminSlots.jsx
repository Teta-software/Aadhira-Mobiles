import { useEffect, useState, useCallback } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { adminSlotsApi } from "../../api/client";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("admin_token");
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try { const d = await res.json(); detail = d.detail || detail; } catch (_) {}
    throw new Error(detail);
  }
  return res.json();
}

export default function AdminSlots() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(null); // slot_id being saved

  const fetchSlots = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch(`/admin/slots?date=${date}`);
      setSlots(data.slots || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => { fetchSlots(); }, [fetchSlots]);

  async function handleUpdate(slotId, patch) {
    setSaving(slotId);
    try {
      await apiFetch(`/admin/slots/${slotId}`, {
        method: "PUT",
        body: JSON.stringify(patch),
      });
      await fetchSlots();
    } catch (e) {
      alert("Failed to update slot: " + e.message);
    } finally {
      setSaving(null);
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-xl sm:text-2xl font-bold text-[#00151e] mb-4 sm:mb-6">Manage Slots</h1>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
        <label className="text-sm font-medium text-gray-700 w-full sm:w-auto">Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="flex-1 sm:flex-none min-w-0 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d6e8a]/30"
        />
        <button
          onClick={fetchSlots}
          className="px-4 py-2 bg-[#00151e] text-white text-sm rounded-xl hover:bg-[#001e2e] transition-colors whitespace-nowrap"
        >
          Refresh
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {loading ? (
        <p className="text-gray-400 text-sm">Loading slots…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {slots.map((slot) => {
            const isSaving = saving === slot.id;
            const statusColor =
              slot.status === "Open"
                ? "border-green-200 bg-green-50"
                : slot.status === "Fully Booked"
                ? "border-red-200 bg-red-50"
                : "border-gray-200 bg-gray-50";

            return (
              <div
                key={slot.id || slot.time_slot}
                className={`rounded-2xl border p-5 space-y-4 ${statusColor}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#00151e] text-sm">{slot.time_slot}</h3>
                  <span
                    className={[
                      "text-xs font-semibold px-2 py-0.5 rounded-full",
                      slot.status === "Open"
                        ? "bg-green-100 text-green-700"
                        : slot.status === "Fully Booked"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-200 text-gray-600",
                    ].join(" ")}
                  >
                    {slot.status}
                  </span>
                </div>

                <div className="text-sm text-gray-600">
                  Booked: <strong>{slot.booked_count}</strong> / <strong>{slot.capacity}</strong>
                </div>

                {slot.id && (
                  <div className="space-y-2">
                    {/* Capacity control */}
                    <div className="flex items-center gap-2">
                      <label className="text-xs text-gray-500 w-20">Capacity:</label>
                      <input
                        type="number"
                        min={slot.booked_count || 1}
                        max={20}
                        defaultValue={slot.capacity}
                        onBlur={(e) => {
                          const val = parseInt(e.target.value);
                          if (!isNaN(val) && val !== slot.capacity) {
                            handleUpdate(slot.id, { capacity: val });
                          }
                        }}
                        className="w-16 px-2 py-1 border border-gray-200 rounded-lg text-xs text-center"
                      />
                    </div>

                    {/* Open/Close toggle */}
                    <button
                      disabled={isSaving}
                      onClick={() =>
                        handleUpdate(slot.id, { is_open: slot.is_open === false ? true : false })
                      }
                      className={[
                        "w-full py-1.5 rounded-lg text-xs font-medium transition-colors disabled:opacity-40",
                        slot.is_open !== false
                          ? "bg-red-100 text-red-700 hover:bg-red-200"
                          : "bg-green-100 text-green-700 hover:bg-green-200",
                      ].join(" ")}
                    >
                      {isSaving ? "Saving…" : slot.is_open !== false ? "🔒 Close Slot" : "🔓 Open Slot"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </AdminLayout>
  );
}
