import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { FiArrowUpRight, FiSun, FiMoon } from "react-icons/fi";
import { LOGO } from "../../constants/images";
import { useTheme } from "../../context/ThemeContext";
import "./Navbar.css";

export default function Navbar({ navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { path: "/", label: "Home", num: "01" },
    { path: "/services", label: "Services", num: "02" },
    { path: "/about", label: "About", num: "03" },
    { path: "/blog", label: "Insights", num: "04" },
  ];

  const go = (path) => {
    navigate(path);
    setOpen(false);
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  // Reusable theme toggle (used in both desktop nav and mobile overlay)
  const ThemeToggle = ({ className = "" }) => (
    <button
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb">
          {theme === "dark" ? <FiMoon size={12} /> : <FiSun size={12} />}
        </span>
      </span>
    </button>
  );

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="nav-inner">
            <div className="nav-logo" onClick={() => go("/")}>
              <img src={LOGO} alt="Infinite Holdings" className="nav-logo-img" />
            </div>

            <ul className="nav-links">
              {links.map((l) => (
                <li key={l.path}>
                  <button
                    className={isActive(l.path) ? "active" : ""}
                    onClick={() => go(l.path)}
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="nav-right">
              <ThemeToggle />
              <button className="nav-cta" onClick={() => go("/contact")}>
                <span>Contact Us</span>
                <span className="nav-cta-arrow"><FiArrowUpRight /></span>
              </button>
            </div>

            <button className="nav-burger" onClick={() => setOpen(true)}>
              <HiMenuAlt4 size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-overlay ${open ? "open" : ""}`}>
        <div className="mobile-head">
          <img src={LOGO} alt="Infinite Holdings" style={{ height: 36 }} />
          <div className="mobile-head-actions">
            <ThemeToggle className="theme-toggle-mobile" />
            <button className="mobile-close" onClick={() => setOpen(false)}><HiX size={22} /></button>
          </div>
        </div>
        <div className="mobile-nav">
          {links.map((l) => (
            <button
              key={l.path}
              className={isActive(l.path) ? "active" : ""}
              onClick={() => go(l.path)}
            >
              <span>{l.label}</span>
              <span>{l.num}</span>
            </button>
          ))}
          <button
            className={isActive("/contact") ? "active" : ""}
            onClick={() => go("/contact")}
            style={{ color: "var(--gold)" }}
          >
            <span>Contact</span>
            <span>05</span>
          </button>
        </div>
      </div>
    </>
  );
}