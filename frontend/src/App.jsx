import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import FloatingButtons from "./components/common/FloatingButtons";
import Home from "./pages/Home";
import BookPickup from "./pages/BookPickup";

// ── Admin imports ──────────────────────────────────────────────────────────
import { AdminAuthProvider } from "./context/AdminAuthContext";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminSlots from "./pages/admin/AdminSlots";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// ── Public site shell (navbar + footer + floating buttons) ────────────────
// Admin pages render full-screen with their own AdminLayout, so they are
// NOT wrapped in this shell.
function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden w-full relative">
      <Navbar />
      <main className="flex-1 w-full overflow-x-hidden">{children}</main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AdminAuthProvider>
        <Routes>
          {/* ── Public customer-facing routes ── */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route
            path="/book"
            element={
              <PublicLayout>
                <BookPickup />
              </PublicLayout>
            }
          />

          {/* ── Admin routes (no navbar/footer — own layout) ── */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute>
                <AdminBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/slots"
            element={
              <ProtectedRoute>
                <AdminSlots />
              </ProtectedRoute>
            }
          />

          {/* Convenience: /admin -> /admin/dashboard (or login if not authed) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}
