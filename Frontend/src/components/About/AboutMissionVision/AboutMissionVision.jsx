import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutMissionVision.css";

export default function AboutMissionVision() {
  const r = useScrollReveal();

  return (
    <section className="mv-section">
      <div className="container mv-shell">
        <div className={`mv-card ${r.className}`} ref={r.ref}>
          <div className="mv-bg-word">Vision</div>
          <div className="mv-label">Our Vision</div>
          <h3 className="mv-title mv-vision">Building an <em>enduring</em><br />enterprise and legacy</h3>
          <p className="mv-text">
            On the altar of hard work, creativity and dedication — we aim to be one of the most efficient and customer-friendly organizations in our chosen industries, delivering world-class engineering products and services.
          </p>
        </div>

        <div className={`mv-card gold ${r.className}`} ref={r.ref}>
          <div className="mv-bg-word">Mission</div>
          <div className="mv-label">Our Mission</div>
          <h3 className="mv-title mv-mission">Thinking it &<br /><em>delivering</em> it with excellence</h3>
          <p className="mv-text">
            We respond to customers' needs quickly and flexibly, working continually to improve the quality of our equipment and services. Your One-Stop Solution Partner — built for the long run.
          </p>
        </div>
      </div>
    </section>
  );
}