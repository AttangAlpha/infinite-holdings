import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import "./ProtectedRoute.css";

export default function ProtectedRoute({ navigate, children }) {
  const { isAuthenticated, checking } = useAuth();

  useEffect(() => {
    if (!checking && !isAuthenticated) {
      navigate("/admin/login");
    }
  }, [checking, isAuthenticated, navigate]);

  if (checking) {
    return (
      <div className="protected-route-loading">
        <div className="protected-route-spinner" />
      </div>
    );
  }

  if (!isAuthenticated) return null; // redirect effect above is already firing

  return children;
}