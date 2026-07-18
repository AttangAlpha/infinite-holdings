import { useScrollReveal } from "../../hooks/useScrollReveal";
import { BRAND_PARTNERS } from "../../constants/brandPartners";
import "./BrandPartnersSection.css";

export default function BrandPartnersSection({ navigate }) {
  const r = useScrollReveal();

  const goToBrand = (slug) => {
    navigate(`brands/${slug}`);
    window.scrollTo(0, 0);
  };

  return (
    <section className="home-brands">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Trusted Partnerships
          </div>
          <h2 className="section-title">World-class brands,<br /><span>locally deployed</span></h2>
          <p className="home-section-sub">
            We represent the most reliable technology providers in each category — chosen for product quality, longevity, and support across African terrains.
          </p>
        </div>

        <div className="home-brand-grid">
          {BRAND_PARTNERS.map((b) => (
            <button
              key={b.slug}
              type="button"
              className="home-brand-card"
              onClick={() => goToBrand(b.slug)}
              aria-label={`View ${b.name} products`}
            >
              <img
                className="home-brand-logo"
                src={b.logo}
                alt={`${b.name} logo`}
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
              <div className="home-brand-overlay">
                <div className="home-brand-name">{b.name}</div>
                <div className="home-brand-cat">{b.category}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}