import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutTeam.css";

const credentials = [
  { num: "60+", label: "Engineers, technicians & integrators" },
  { num: "10+", label: "Years average field experience per rigger" },
  { num: "Bi-annual", label: "Internal training programs" },
  { num: "ISO", label: "Certified quality management" },
];

export default function AboutTeam() {
  const r = useScrollReveal();

  return (
    <section className="about-team">
      <div className="container about-team-shell">
        <div className={`about-team-text ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Behind the Work
          </div>
          <h2 className="section-title">A team trained for<br /><span>any terrain</span></h2>
          <p className="about-team-desc">
            Our engineers and technicians have honed their craft across the toughest environments on the African continent — deploying complex systems indoors, outdoors, wired, wireless, on-grid and off-grid. Regular training keeps them ahead of the technologies they install.
          </p>
        </div>

        <div className="about-team-stats">
          {credentials.map((c) => (
            <div key={c.label} className="about-team-stat">
              <div className="about-team-stat-num">{c.num}</div>
              <div className="about-team-stat-label">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}