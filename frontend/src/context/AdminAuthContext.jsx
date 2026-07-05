import { createContext, useContext, useState, useCallback } from "react";
import { adminAuthApi } from "../api/client";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const token = localStorage.getItem("admin_token");
    const username = localStorage.getItem("admin_username");
    return token ? { token, username } : null;
  });

  const login = useCallback(async (username, password) => {
    const data = await adminAuthApi.login(username, password);
    localStorage.setItem("admin_token", data.access_token);
    localStorage.setItem("admin_username", data.username);
    setAdmin({ token: data.access_token, username: data.username });
    return data;
  }, []);

  const logout = useCallback(async () => {
    try { await adminAuthApi.logout(); } catch (_) {}
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_username");
    setAdmin(null);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  return ctx;
}
