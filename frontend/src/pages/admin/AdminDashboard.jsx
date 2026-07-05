import { useEffect, useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { adminDashboardApi } from "../../api/client";

function StatCard({ label, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-100 min-w-0">
      <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
        <span className="text-xl sm:text-2xl">{icon}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${color}`}>{label}</span>
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-[#00151e]">{value ?? "—"}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    adminDashboardApi
      .getSummary()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-xl sm:text-2xl font-bold text-[#00151e] mb-4 sm:mb-6">Dashboard</h1>

      {loading && <p className="text-gray-400 text-sm">Loading…</p>}
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <StatCard label="Today's Bookings" value={data.todays_bookings} icon="📅" color="bg-blue-100 text-blue-700" />
            <StatCard label="Upcoming" value={data.upcoming_bookings} icon="🔜" color="bg-purple-100 text-purple-700" />
            <StatCard label="Pending" value={data.pending_bookings} icon="⏳" color="bg-yellow-100 text-yellow-700" />
            <StatCard label="In Progress" value={data.in_progress_bookings} icon="🔧" color="bg-orange-100 text-orange-700" />
            <StatCard label="Completed" value={data.completed_repairs} icon="✅" color="bg-green-100 text-green-700" />
            <StatCard label="Cancelled" value={data.cancelled_bookings} icon="❌" color="bg-red-100 text-red-700" />
            <StatCard label="Total Bookings" value={data.total_bookings} icon="📊" color="bg-gray-100 text-gray-700" />
            <StatCard label="Open Slots Today" value={data.available_slots_today} icon="🕐" color="bg-teal-100 text-teal-700" />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6">
            <h2 className="font-semibold text-[#00151e] mb-4">Today's Slot Availability</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(data.todays_slot_detail || []).map((slot) => (
                <div
                  key={slot.time_slot}
                  className={[
                    "rounded-xl p-3 text-sm border",
                    slot.status === "Open"
                      ? "border-green-200 bg-green-50 text-green-800"
                      : slot.status === "Fully Booked"
                      ? "border-red-200 bg-red-50 text-red-800"
                      : "border-gray-200 bg-gray-50 text-gray-500",
                  ].join(" ")}
                >
                  <p className="font-medium">{slot.time_slot}</p>
                  <p className="text-xs mt-0.5">{slot.status} · {slot.booked_count}/{slot.capacity}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
