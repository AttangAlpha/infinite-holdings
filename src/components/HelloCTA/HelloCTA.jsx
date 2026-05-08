import { FiArrowUpRight, FiX, FiCheck } from "react-icons/fi";
import { MdOutlineSecurity, MdVideocam, MdBolt } from "react-icons/md";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./HelloCTA.css";

export default function HelloCTA({ navigate }) {
  const r = useScrollReveal();
  const go = () => { navigate("contact"); window.scrollTo(0, 0); };

  return (
    <section className="hello-cta">
      <div className="container">
        <div className={`hello-card ${r.className}`} ref={r.ref}>
          <div className="hello-grid">
            <div className="hello-left">
              <div className="hello-hi">
                <span className="hello-hi-emoji">👋</span>
                <span>Say hi</span>
              </div>
              <h2 className="hello-title">
                Hey, <span>Hello!</span><br />
                Let's secure what<br />
                matters to you.
              </h2>
              <p className="hello-desc">
                Ready to start your security project? Our expert team is one call away — free consultations, detailed quotes, and emergency support any time you need us.
              </p>
              <button className="hello-btn" onClick={go}>
                Call Now
                <span className="hello-btn-arrow"><FiArrowUpRight size={14} /></span>
              </button>
            </div>

            <div className="hello-right">
              <div className="hello-orbit">
                <div className="hello-orbit-circle hello-orbit-1" />
                <div className="hello-orbit-circle hello-orbit-2" />
                {/* <div className="hello-orbit-icon orbit-icon-1"><MdVideocam /></div> */}
                <div className="hello-orbit-icon orbit-icon-2"><MdOutlineSecurity /></div>
                <div className="hello-orbit-icon orbit-icon-3"><MdBolt /></div>
              </div>

              <div className="hello-phone">
                <div className="hello-phone-notch" />
                <div className="hello-phone-screen">
                  <div className="hello-phone-time">Incoming Call</div>
                  <div className="hello-phone-caller">
                    <div className="hello-phone-avatar">IH</div>
                    <div className="hello-phone-name">Infinite Holdings</div>
                    <div className="hello-phone-number">+234 802 327 1927</div>
                  </div>
                  <div className="hello-phone-actions">
                    <div className="hello-phone-btn end"><FiX /></div>
                    <div className="hello-phone-btn answer"><FiCheck /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
