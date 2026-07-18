import { FiPhoneCall, FiPenTool, FiTool, FiRefreshCw } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./ServicesProcess.css";

const steps = [
  {
    num: "01",
    icon: <FiPhoneCall />,
    title: "Consult",
    desc: "We start with a site visit and risk assessment — listening to your operational reality before any spec sheet appears.",
  },
  {
    num: "02",
    icon: <FiPenTool />,
    title: "Design",
    desc: "Our engineers draft a system tailored to your environment, integrating with what you have and scaling for what's next.",
  },
  {
    num: "03",
    icon: <FiTool />,
    title: "Deploy",
    desc: "Trained technicians install, configure and commission — indoor, outdoor, wired or wireless, on-grid or off.",
  },
  {
    num: "04",
    icon: <FiRefreshCw />,
    title: "Maintain",
    desc: "Annual and half-yearly preventive maintenance, with 24/7 support that keeps every system at peak performance.",
  },
];

export default function ServicesProcess() {
  const r = useScrollReveal();

  return (
    <section className="svc-process">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> How We Deliver
          </div>
          <h2 className="section-title">From first call,<br />to <span>lifetime support</span></h2>
          <p className="section-lead">
            Every Infinite Holdings project follows a four-stage process, refined over three decades and tested across thousands of installations.
          </p>
        </div>

        <div className="svc-process-grid">
          {steps.map((s, i) => (
            <div key={s.num} className="svc-process-card">
              <div className="svc-process-num">{s.num}</div>
              <div className="svc-process-icon">{s.icon}</div>
              <h3 className="svc-process-title">{s.title}</h3>
              <p className="svc-process-desc">{s.desc}</p>
              {i < steps.length - 1 && <div className="svc-process-arrow" aria-hidden="true">→</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}