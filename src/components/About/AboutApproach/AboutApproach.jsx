import { FiHeadphones, FiTool, FiRefreshCw } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutApproach.css";

const steps = [
  {
    num: "01",
    icon: <FiHeadphones />,
    title: "Listen",
    em: "deeply",
    desc: "Every project begins with site inspection and a careful study of your operational reality — not a generic spec sheet. We listen first, then design.",
  },
  {
    num: "02",
    icon: <FiTool />,
    title: "Engineer",
    em: "precisely",
    desc: "Our systems engineers, technicians and integrators deploy across any environment — indoor, outdoor, wired, wireless, on-grid and off-grid.",
  },
  {
    num: "03",
    icon: <FiRefreshCw />,
    title: "Maintain",
    em: "relentlessly",
    desc: "Annual and half-yearly preventive and corrective maintenance keeps every system at optimum performance — long after the install team leaves.",
  },
];

export default function AboutApproach() {
  const r = useScrollReveal();

  return (
    <section className="about-approach">
      <div className="container about-approach-shell">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> How We Work
          </div>
          <h2 className="section-title">From the first call,<br />through <span>every season</span> after</h2>
          <p className="about-approach-sub">
            We are your One-Stop Solution Partner — flexible, responsive, and built for the long run.
          </p>
        </div>

        <div className="about-approach-grid">
          {steps.map((s) => (
            <div key={s.num} className="about-approach-card">
              <div className="about-approach-num">{s.num}</div>
              <div className="about-approach-icon">{s.icon}</div>
              <h3 className="about-approach-title">{s.title} <em>{s.em}</em></h3>
              <p className="about-approach-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}