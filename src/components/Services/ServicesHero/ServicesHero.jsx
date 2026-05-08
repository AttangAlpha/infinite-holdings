import { useState, useEffect } from "react";
import { SERVICES_HERO_IMAGES } from "../../../constants/services";
import "./ServicesHero.css";

export default function ServicesHero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES_HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="svc-hero">
      <div className="svc-hero-bg">
        {SERVICES_HERO_IMAGES.map((img, i) => (
          <div
            key={i}
            className={`svc-hero-slide ${i === activeIndex ? "active" : ""}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="svc-hero-overlay" />
      </div>

      <div className="container">
        <div className="svc-hero-content">
          <div className="pill svc-hero-pill">
            <span className="pill-dot" /> Your One-Stop Solution Partner
          </div>
          <h1 className="svc-hero-title">
            Security, safety & energy <span>solutions</span>
          </h1>
          <p className="svc-hero-desc">
            Twelve integrated service lines, decades of field expertise and partnerships with the world's most reliable technology providers — engineered for Nigerian and Sub-Saharan conditions.
          </p>

          <div className="svc-hero-dots">
            {SERVICES_HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                className={`svc-hero-dot ${i === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}