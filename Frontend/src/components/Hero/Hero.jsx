import { useState, useEffect } from "react";
import { HiStar } from "react-icons/hi";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { MdOutlineSecurity } from "react-icons/md";
import "./Hero.css";

const HERO_IMAGES = [
  { src: "/images/heroCCTV.webp", label: "CCTV Surveillance" },
  { src: "/images/heroMonitoring.webp", label: "Live Monitoring" },
  { src: "/images/heroAccessControl.webp", label: "Access Control" },
  { src: "/images/heroFireExt.webp", label: "Fire Safety" },
];

export default function Hero({ navigate }) {
  const go = (p) => { navigate(p); window.scrollTo(0, 0); };

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 10000); // change every 10 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {/* Rotating background images */}
      <div className="hero-bg-slideshow">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className={`hero-bg-slide ${i === activeIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${img.src})` }}
          />
        ))}
        <div className="hero-bg-overlay" />
      </div>

      <div className="container">
        <div className="hero-bg-glow" />
        <div className="hero-bg-glow-2" />

        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-icon"><HiStar size={12} /></span>
              <span>Nigeria's trusted security partner — Est. 1989</span>
            </div>

            <h1 className="hero-title">
              Securing what matters <span className="hero-word">engineered</span> for Africa.
            </h1>

            <p className="hero-desc">
              From enterprise CCTV and biometric access to fire suppression, solar power and fleet tracking — we deliver complete, world-class security solutions across Nigeria and the sub-region.
            </p>

            <div className="hero-actions">
              <button className="btn btn-gold" onClick={() => go("services")}>
                Explore Services
                <span className="btn-arrow"><FiArrowUpRight size={14} /></span>
              </button>
              <button className="btn btn-outline" onClick={() => go("contact")}>
                <MdOutlineSecurity size={16} /> Request a Quote
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">35<span>+</span></div>
                <div className="hero-stat-label">Years Experience</div>
              </div>
              <div>
                <div className="hero-stat-num">10K<span>+</span></div>
                <div className="hero-stat-label">Projects Delivered</div>
              </div>
              <div>
                <div className="hero-stat-num">24/7</div>
                <div className="hero-stat-label">Active Support</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            {/* Floating live badge showing current scene */}
            <div className="hero-scene-badge">
              <span className="hero-scene-live" /> LIVE
              <span className="hero-scene-label">{HERO_IMAGES[activeIndex].label}</span>
            </div>

            <div className="float-badge float-badge-1">
              <span className="float-badge-icon"><FiClock size={14} /></span>
              <span>24/7 <strong>Active Support</strong></span>
            </div>

            <div className="float-chip float-chip-1">
              <div className="float-chip-avatar">i</div>
              <div>
                <div className="float-chip-name">Professional Service</div>
                <div className="float-chip-sub">Online now</div>
              </div>
            </div>

            {/* Slide indicators */}
            <div className="hero-indicators">
              {HERO_IMAGES.map((_, i) => (
                <button
                  key={i}
                  className={`hero-indicator ${i === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Show slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}