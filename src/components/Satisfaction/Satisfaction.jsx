import { useState } from "react";
import { FiCheck, FiClock, FiHeadphones, FiTool, FiUsers } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { IMG } from "../../constants/images";
import "./Satisfaction.css";

const features = [
  {
    icon: <FiUsers />, title: "Friendly, Professional Team",
    desc: "Our engineers arrive with a clear objective of diagnosing and solving your security challenge — approachable, certified, factory-trained and always prepared."
  },
  {
    icon: <FiHeadphones />, title: "Fast Response Answer",
    desc: "Direct lines, rapid dispatch, and dedicated account managers ensure every inquiry is answered within hours, not days."
  },
  {
    icon: <FiClock />, title: "24/7 Emergency Services",
    desc: "Round-the-clock monitoring and emergency response across Nigeria — because security threats don't follow business hours."
  },
  {
    icon: <FiTool />, title: "Preventive Maintenance",
    desc: "Annual and half-yearly maintenance programs keep your systems at peak performance, with predictable budgeting and zero surprises."
  },
];

export default function Satisfaction() {
  const [openIdx, setOpenIdx] = useState(0);
  const r1 = useScrollReveal();
  const r2 = useScrollReveal();

  return (
    <section className="satisfaction">
      <div className="container">
        <div className="sat-grid">
          <div className={r1.className} ref={r1.ref}>
            <div className="sat-visual">
              <img src="/images/satisfied.webp" alt="Infinite Holdings field engineer" />

              <div className="sat-exp-badge">
                <div className="sat-exp-badge-num">35+</div>
                <div className="sat-exp-badge-text">years of excellence</div>
              </div>

              <div className="sat-check-chip">
                <div className="sat-check-icon"><FiCheck size={12} /></div>
                <span>Certified Engineers</span>
              </div>
{/* 
              <div className="sat-chats">
                <div className="sat-chat them">Hi, can you help me? <span className="sat-chat-heart">✋</span></div>
                <div className="sat-chat me">On my way — 20 minutes.</div>
                <div className="sat-chat them">Thanks for your help! <span className="sat-chat-heart">❤</span></div>
              </div> */}
            </div>
          </div>

          <div className={`sat-content ${r2.className}`} ref={r2.ref}>
            <div className="sat-pill-wrap">
              <div className="pill"><span className="pill-dot" /> Why Choose Infinite</div>
            </div>

            <h2 className="sat-title">
              100% satisfaction<br />
              receiving <span>our services</span>
            </h2>

            <p className="sat-lead">
              We solve every security problem end-to-end — emergency service, industry-leading brands, and engineers with decades of experience ready to deploy anywhere in Nigeria.
            </p>

            <div className="sat-accordion">
              {features.map((f, i) => (
                <div key={i} className={`sat-item ${openIdx === i ? "open" : ""}`}>
                  <div className="sat-item-header" onClick={() => setOpenIdx(openIdx === i ? -1 : i)}>
                    <div className="sat-item-title">
                      <div className="sat-item-icon">{f.icon}</div>
                      {f.title}
                    </div>
                    <div className="sat-item-toggle">+</div>
                  </div>
                  <div className="sat-item-body">
                    <div className="sat-item-body-inner">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
