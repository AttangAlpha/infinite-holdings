import { FiShield, FiZap, FiCpu, FiUsers } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./CapabilitiesSection.css";

const capabilities = [
  { icon: <FiShield />, title: "Indoor & outdoor", desc: "Deployments across every environment, fully weatherproofed where required." },
  { icon: <FiZap />, title: "On-grid & off-grid", desc: "Power solutions for connected sites and remote installations." },
  { icon: <FiCpu />, title: "Wired & wireless", desc: "Hybrid systems designed for resilience, scale, and ease of upgrade." },
  { icon: <FiUsers />, title: "Preventive maintenance", desc: "Annual and half-yearly servicing keeps every system at peak performance." },
];

export default function CapabilitiesSection() {
  const r = useScrollReveal();
  return (
    <section className="home-capabilities">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Built for Every Environment
          </div>
          <h2 className="section-title">Wherever the work <span>takes us</span></h2>
          <p className="section-lead">
            Indoor or outdoor, wired or wireless, on-grid or off-grid — our team deploys equipment in any condition. And we don't disappear after install.
          </p>
        </div>

        <div className="home-cap-grid">
          {capabilities.map((c) => (
            <div key={c.title} className="home-cap-card">
              <div className="home-cap-icon">{c.icon}</div>
              <div className="home-cap-title">{c.title}</div>
              <p className="home-cap-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}