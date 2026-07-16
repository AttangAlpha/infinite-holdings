import { useEffect, useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { services } from "../../../constants/services";
import "./ServicesFeaturedProducts.css";

// Pick the first product from each of the first 6 services as the showcase.
// Each product now carries its own `.image`, attached automatically in
// constants/services.js from PRODUCT_IMAGES (constants/images.js).
const featured = services.slice(0, 6).map((s) => ({
  ...s.products[0],
  serviceTitle: s.title,
  serviceSlug: s.slug,
  Icon: s.Icon,
}));

export default function ServicesFeaturedProducts({ navigate }) {
  const r = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(null);
  const active = activeIndex !== null ? featured[activeIndex] : null;

  const close = () => setActiveIndex(null);

  // Close on Escape, and lock background scroll while the overlay is open.
  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeIndex]);

  return (
    <section className="svc-featured">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Featured Products
          </div>
          <h2 className="section-title">Equipment we <span>stand behind</span></h2>
          <p className="section-lead">
            A curated selection from across our catalogue — premium gear from world-class manufacturers, deployed and maintained across thousands of sites.
          </p>
        </div>

        <div className="svc-featured-grid">
          {featured.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className="svc-featured-card"
              onClick={() => setActiveIndex(i)}
              aria-label={`View details for ${p.name}`}
            >
              <img className="svc-featured-img" src={p.image} alt={p.name} loading="lazy" />
              <span className="svc-featured-tag svc-featured-tag-float">{p.tag}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="svc-featured-backdrop" onClick={close}>
          <div className="svc-featured-modal" onClick={(e) => e.stopPropagation()}>
            <button className="svc-featured-modal-close" onClick={close} aria-label="Close">
              <FiX />
            </button>

            <img className="svc-featured-modal-img" src={active.image} alt={active.name} />

            <div className="svc-featured-modal-overlay">
              <div className="svc-featured-modal-head">
                <span className="svc-featured-tag">{active.tag}</span>
                <span className="svc-featured-icon"><active.Icon /></span>
              </div>
              <h3 className="svc-featured-modal-name">{active.name}</h3>
              <p className="svc-featured-modal-desc">{active.desc}</p>
              <button
                type="button"
                className="svc-featured-modal-cta"
                onClick={() => { navigate(`/services/${active.serviceSlug}`); }}
              >
                {active.serviceTitle} <FiArrowUpRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}