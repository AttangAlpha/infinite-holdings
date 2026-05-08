import { FiArrowUpRight } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { services } from "../../../constants/services";
import "./ServicesFeaturedProducts.css";

// Pick the first product from each of the first 6 services as the showcase
const featured = services.slice(0, 6).map((s) => ({
  ...s.products[0],
  serviceTitle: s.title,
  serviceSlug: s.slug,
  Icon: s.Icon,
}));

export default function ServicesFeaturedProducts({ navigate }) {
  const r = useScrollReveal();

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
          {featured.map((p) => {
            const Icon = p.Icon;
            return (
              <article
                key={p.name}
                className="svc-featured-card"
                onClick={() => navigate(`/services/${p.serviceSlug}`)}
              >
                <div className="svc-featured-card-head">
                  <span className="svc-featured-tag">{p.tag}</span>
                  <span className="svc-featured-icon"><Icon /></span>
                </div>
                <h3 className="svc-featured-name">{p.name}</h3>
                <p className="svc-featured-desc">{p.desc}</p>
                <div className="svc-featured-meta">
                  <span className="svc-featured-service">{p.serviceTitle}</span>
                  <FiArrowUpRight className="svc-featured-arrow" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}