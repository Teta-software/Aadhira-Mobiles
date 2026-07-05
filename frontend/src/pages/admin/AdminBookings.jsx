import { useEffect, useState, useCallback } from "react";
import { Trash2 } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { adminBookingsApi } from "../../api/client";

const STATUSES = ["Pending", "Confirmed", "Completed", "Cancelled"];

const STATUS_COLORS = {
  Pending: "bg-yellow-100 text-yellow-800",
  Confirmed: "bg-blue-100 text-blue-800",
  "In Progress": "bg-orange-100 text-orange-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
};

// Statuses that are allowed to be deleted
const DELETABLE_STATUSES = ["Completed", "Cancelled"];

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const [updating, setUpdating] = useState(null); // booking id being status-updated

  // Delete confirmation modal state
  const [deleteTarget, setDeleteTarget] = useState(null); // booking object pending deletion
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await adminBookingsApi.list({
        search,
        date,
        status: statusFilter,
        page,
        page_size: 20,
      });
      setBookings(data.bookings || []);
      setTotal(data.total || 0);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search, date, statusFilter, page]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  async function handleStatusChange(id, newStatus) {
    setUpdating(id);
    try {
      await adminBookingsApi.updateStatus(id, newStatus);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
      );
    } catch (e) {
      alert("Failed to update status: " + e.message);
    } finally {
      setUpdating(null);
    }
  }

  function requestDelete(booking) {
    setDeleteError("");
    setDeleteTarget(booking);
  }

  function closeDeleteModal() {
    if (deleting) return; // don't allow closing mid-request
    setDeleteTarget(null);
    setDeleteError("");
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await adminBookingsApi.delete(deleteTarget.id);
      setBookings((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setTotal((prev) => Math.max(0, prev - 1));
      setDeleteTarget(null);
    } catch (e) {
      setDeleteError(e.message || "Failed to delete booking.");
    } finally {
      setDeleting(false);
    }
  }

  const totalPages = Math.ceil(total / 20);

  return (
    <AdminLayout>
      <h1 className="text-xl sm:text-2xl font-bold text-[#00151e] mb-4 sm:mb-6">
        Bookings
      </h1>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 mb-6">
        <input
          type="text"
          placeholder="Search name / phone…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d6e8a]/30 w-full sm:w-auto"
        />
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d6e8a]/30 w-full sm:w-auto"
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0d6e8a]/30 w-full sm:w-auto"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button
          onClick={() => {
            setSearch("");
            setDate("");
            setStatusFilter("");
            setPage(1);
          }}
          className="px-3 py-2 text-sm text-gray-500 hover:text-gray-800 border border-gray-200 rounded-xl w-full sm:w-auto"
        >
          Clear
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Loading / empty states (shared) */}
        {loading && (
          <p className="px-4 py-8 text-center text-gray-400 text-sm">
            Loading…
          </p>
        )}
        {!loading && bookings.length === 0 && (
          <p className="px-4 py-8 text-center text-gray-400 text-sm">
            No bookings found.
          </p>
        )}

        {/* Mobile / tablet: stacked cards (below md) */}
        {!loading && bookings.length > 0 && (
          <div className="md:hidden divide-y divide-gray-50">
            {bookings.map((b) => {
              const canDelete = DELETABLE_STATUSES.includes(b.status);
              return (
                <div key={b.id} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-medium text-[#00151e] truncate">
                        {b.name}
                      </p>
                      <p className="text-xs text-gray-400">{b.phone}</p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold px-2 py-1 rounded-full ${
                        STATUS_COLORS[b.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-gray-600 pt-1">
                    <div>
                      <p className="text-gray-400">Device</p>
                      <p className="text-[#00151e] font-medium">
                        {b.brand} {b.model}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">Problem</p>
                      <p>{b.problem_type}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Date / Slot</p>
                      <p className="text-[#00151e] font-medium">
                        {b.booking_date}
                      </p>
                      <p className="text-gray-400">{b.time_slot}</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Type</p>
                      <p>{b.service_type}</p>
                    </div>
                  </div>

                  <div className="pt-1 flex items-center gap-2">
                    <select
                      disabled={updating === b.id}
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      className="flex-1 min-w-0 text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none disabled:opacity-40"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    {canDelete && (
                      <button
                        onClick={() => requestDelete(b)}
                        aria-label="Delete booking"
                        title="Delete booking"
                        className="shrink-0 p-1.5 rounded-lg text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Desktop / tablet-landscape: table (md and up) */}
        {!loading && bookings.length > 0 && (
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {[
                    "Customer",
                    "Device",
                    "Problem",
                    "Date / Slot",
                    "Type",
                    "Status",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {bookings.map((b) => {
                  const canDelete = DELETABLE_STATUSES.includes(b.status);
                  return (
                    <tr
                      key={b.id}
                      className="hover:bg-gray-50/60 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#00151e]">{b.name}</p>
                        <p className="text-xs text-gray-400">{b.phone}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#00151e]">{b.brand}</p>
                        <p className="text-xs text-gray-400">{b.model}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {b.problem_type}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-[#00151e]">
                          {b.booking_date}
                        </p>
                        <p className="text-xs text-gray-400">{b.time_slot}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {b.service_type}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded-full ${
                            STATUS_COLORS[b.status] ||
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <select
                            disabled={updating === b.id}
                            value={b.status}
                            onChange={(e) =>
                              handleStatusChange(b.id, e.target.value)
                            }
                            className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none disabled:opacity-40"
                          >
                            {STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>

                          {canDelete && (
                            <button
                              onClick={() => requestDelete(b)}
                              aria-label="Delete booking"
                              title="Delete booking"
                              className="p-1.5 rounded-lg text-red-500 border border-red-200 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-4 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Showing page {page} of {totalPages} ({total} total)
            </p>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="flex-1 sm:flex-none px-3 py-1.5 text-xs border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                Previous
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="flex-1 sm:flex-none px-3 py-1.5 text-xs border border-gray-200 rounded-lg disabled:opacity-40 hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeDeleteModal}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-[#00151e] mb-2">
              Delete booking?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              This will permanently delete{" "}
              <span className="font-medium text-[#00151e]">
                {deleteTarget.name}
              </span>
              's booking from the database. This action cannot be undone.
            </p>

            {deleteError && (
              <p className="text-red-500 text-xs mb-4">{deleteError}</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={closeDeleteModal}
                disabled={deleting}
                className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-40 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleting}
                className="flex-1 px-4 py-2 text-sm bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-40 transition-colors"
              >
                {deleting ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
