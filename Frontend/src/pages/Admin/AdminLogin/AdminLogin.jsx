import { useEffect, useState } from "react";
import { FiLock, FiArrowUpRight } from "react-icons/fi";
import { useAuth } from "../../../context/AuthContext";
import "./AdminLogin.css";

export default function AdminLogin({ navigate }) {
  const { login, isAuthenticated, checking } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Already logged in? Skip straight to the dashboard.
  useEffect(() => {
    if (!checking && isAuthenticated) navigate("/admin");
  }, [checking, isAuthenticated, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(username, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-icon"><FiLock size={22} /></div>
        <h1 className="admin-login-title">Admin Login</h1>
        <p className="admin-login-sub">Sign in to manage blog posts.</p>

        <form className="admin-login-form" onSubmit={submit}>
          <div className="admin-login-field">
            <label>Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="admin-login-field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          {error && <div className="admin-login-error">{error}</div>}

          <button type="submit" className="btn btn-gold admin-login-submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign In"}
            <span className="btn-arrow"><FiArrowUpRight size={14} /></span>
          </button>
        </form>
      </div>
    </div>
  );
}