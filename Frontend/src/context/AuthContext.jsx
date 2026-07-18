import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(null);
  const [checking, setChecking] = useState(true);

  // On first load, ask the server if the httpOnly cookie (if any) is still
  // a valid session — we never store the token ourselves, so this is the
  // only way to know if the admin is logged in.
  useEffect(() => {
    api.me()
      .then((res) => setUsername(res.username))
      .catch(() => setUsername(null))
      .finally(() => setChecking(false));
  }, []);

  const login = useCallback(async (usernameInput, password) => {
    const res = await api.login(usernameInput, password); // throws on 401/429 with a readable message
    setUsername(res.username);
    return res;
  }, []);

  const logout = useCallback(async () => {
    await api.logout().catch(() => {});
    setUsername(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ username, isAuthenticated: Boolean(username), checking, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}