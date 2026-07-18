import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { BRAND_PARTNERS } from "../../../constants/brandPartners";
import "./AboutPartners.css";

export default function AboutPartners({ navigate }) {
  const r = useScrollReveal();

  const goToBrand = (slug) => {
    navigate(`brands/${slug}`);
    window.scrollTo(0, 0);
  };

  return (
    <section className="partners-section">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Strategic Partners
          </div>
          <h2 className="section-title">Backed by <span>global manufacturers</span></h2>
          <p className="partners-sub">
            We source equipment from original manufacturers across Australia, Turkey, China, the USA and Canada — partnering with top global brands to bring best-in-class technology to every site.
          </p>
        </div>

        <div className="partners-grid">
          {BRAND_PARTNERS.map((b) => (
            <button
              key={b.slug}
              type="button"
              className="partner-item"
              onClick={() => goToBrand(b.slug)}
              aria-label={`View ${b.name} products`}
            >
              <img
                className="partner-logo"
                src={b.logo}
                alt={`${b.name} logo`}
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "block"; }}
              />
              <span className="partner-name-fallback">{b.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}