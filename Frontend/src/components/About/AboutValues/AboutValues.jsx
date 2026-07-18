import { FaAward, FaLightbulb, FaHandshake, FaInfinity } from "react-icons/fa";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutValues.css";

const values = [
  { num: "01", icon: <FaAward />, name: "Engineering", em: "excellence", desc: "Quality and efficiency are our watchwords on every project, every time." },
  { num: "02", icon: <FaLightbulb />, name: "Fearless", em: "innovation", desc: "Constantly exploring cutting-edge technologies to solve real problems." },
  { num: "03", icon: <FaHandshake />, name: "Unwavering", em: "integrity", desc: "We build lasting relationships through transparency, honesty and reliability." },
  { num: "04", icon: <FaInfinity />, name: "Relentless", em: "dedication", desc: "35+ years of commitment to securing what matters most to our clients." },
];

export default function AboutValues() {
  const r = useScrollReveal();

  return (
    <section className="values-section">
      <div className="container values-shell">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> What Drives Us
          </div>
          <h2 className="section-title">Our core <span>values</span></h2>
        </div>
        <div className="values-grid">
          {values.map((v) => (
            <div key={v.num} className="value-card">
              <div className="value-num">{v.num}</div>
              <div className="value-icon">{v.icon}</div>
              <div className="value-name">{v.name} <em>{v.em}</em></div>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}