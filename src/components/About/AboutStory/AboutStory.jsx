import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { IMG } from "../../../constants/images";
import "./AboutStory.css";

export default function AboutStory({ navigate }) {
  const r1 = useScrollReveal();
  const r2 = useScrollReveal();

  return (
    <section className="about-story">
      <div className="container about-story-shell">
        <div className={r1.className} ref={r1.ref}>
          <div className="about-story-visual">
            <img src={IMG.aboutTeam} alt="Infinite Holdings team" className="about-story-img" />
            <div className="about-story-floater about-story-floater-1">
              <div className="about-story-floater-big">Client <em>trust</em></div>
              <div className="about-story-floater-label">Satisfaction Rating</div>
              <div className="about-progress">
                <div className="about-progress-bar" />
              </div>
              <div className="about-progress-label">95% — industry leading</div>
            </div>
          </div>
        </div>

        <div className={r2.className} ref={r2.ref}>
          <div className="pill" style={{ display: "inline-flex", marginBottom: 20 }}>
            <span className="pill-dot" /> Our Story
          </div>
          <h2 className="about-content-title">Three decades of<br /><span>building trust</span></h2>
          <p className="about-content-text">
            Founded in 1989, Infinite Holdings has grown to become one of Nigeria's leading providers of electronic security and safety systems, vehicle tracking, renewable energy, telecommunications and IT.
          </p>
          <p className="about-content-text">
            Our greatest asset is our expertise, honed across varied terrains and industries on the African continent. We partner with the world's most reliable technology providers to deliver complete, compatible, cutting-edge solutions.
          </p>

          <div style={{ display: "flex", gap: 14, marginTop: 30 }}>
            <button className="btn btn-gold" onClick={() => { navigate("services"); window.scrollTo(0, 0); }}>
              Our Services
            </button>
            <button className="btn btn-outline" onClick={() => { navigate("contact"); window.scrollTo(0, 0); }}>
              Contact Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}