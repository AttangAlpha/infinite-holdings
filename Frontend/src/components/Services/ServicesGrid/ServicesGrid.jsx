import { FiArrowRight } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { services } from "../../../constants/services";
import "./ServicesGrid.css";

export default function ServicesGrid({ navigate }) {
  const r = useScrollReveal();

  return (
    <section className="svc-grid-section">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> What We Do
          </div>
          <h2 className="section-title">If you can conceive it,<br /><span>we can deliver it</span></h2>
          <p className="section-lead">
            Flexible, scalable solutions across electronic security, safety, power, telecommunications and IT — backed by three decades of expertise and engineered in-house from design to deployment.
          </p>
        </div>

        <div className="svc-grid">
          {services.map((s) => {
            const Icon = s.Icon;
            return (
              <article
                key={s.id}
                className="svc-card"
                onClick={() => navigate(`/services/${s.slug}`)}
              >
                <div className="svc-card-media">
                  <img src={s.img} alt={s.title} />
                  <div className="svc-card-icon">
                    <Icon />
                  </div>
                </div>
                <div className="svc-card-body">
                  <h3 className="svc-card-title">{s.title}</h3>
                  <p className="svc-card-desc">{s.short}</p>
                  <button
                    className="svc-card-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/services/${s.slug}`);
                    }}
                  >
                    View Service Details <FiArrowRight size={14} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}