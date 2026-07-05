const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

// ── Generic fetch helper ────────────────────────────────────────────────────

async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("admin_token");
  const headers = { "Content-Type": "application/json", ...options.headers };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      detail = data.detail || JSON.stringify(data);
    } catch (_) {}
    throw new Error(detail);
  }

  return res.json();
}

// ── Public booking API (no auth required) ────────────────────────────────────

export const publicBookingApi = {
  /** Create a booking – returns the created booking object */
  create: (payload) =>
    apiFetch("/booking", { method: "POST", body: JSON.stringify(payload) }),

  /** Get slot availability for a date (YYYY-MM-DD) */
  getSlots: (date) => apiFetch(`/booking/slots?booking_date=${date}`),
};

// ── Admin auth API ────────────────────────────────────────────────────────────

export const adminAuthApi = {
  login: (username, password) =>
    apiFetch("/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  logout: () => apiFetch("/admin/logout", { method: "POST" }),

  changePassword: (current_password, new_password) =>
    apiFetch("/admin/change-password", {
      method: "POST",
      body: JSON.stringify({ current_password, new_password }),
    }),
};

// ── Admin dashboard API ────────────────────────────────────────────────────────

export const adminDashboardApi = {
  getSummary: () => apiFetch("/admin/dashboard"),
};

// ── Admin bookings API ────────────────────────────────────────────────────────

export const adminBookingsApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(
        Object.entries(params).filter(([, v]) => v != null && v !== "")
      )
    ).toString();
    return apiFetch(`/admin/bookings${qs ? "?" + qs : ""}`);
  },

  getOne: (id) => apiFetch(`/admin/bookings/${id}`),

  updateStatus: (id, status) =>
    apiFetch(`/admin/bookings/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),

  delete: (id) => apiFetch(`/admin/bookings/${id}`, { method: "DELETE" }),
};

// ── Admin slots API ────────────────────────────────────────────────────────────

export const adminSlotsApi = {
  list: (date) => apiFetch(`/admin/slots?date=${date}`),

  setCapacity: (date, time_slot, capacity) =>
    apiFetch("/admin/slots/capacity", {
      method: "PUT",
      body: JSON.stringify({ date, time_slot, capacity }),
    }),

  closeSlot: (date, time_slot) =>
    apiFetch("/admin/slots/close", {
      method: "PUT",
      body: JSON.stringify({ date, time_slot }),
    }),

  openSlot: (date, time_slot) =>
    apiFetch("/admin/slots/open", {
      method: "PUT",
      body: JSON.stringify({ date, time_slot }),
    }),
};
