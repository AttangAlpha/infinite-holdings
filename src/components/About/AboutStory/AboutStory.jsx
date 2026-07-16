import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { IMG } from "../../../constants/images";
import "./AboutStory.css";

export default function AboutStory({ navigate }) {
  const r1 = useScrollReveal();

  return (
    <section className="about-story">
      <div className="container about-story-shell">
        <div className={r1.className} ref={r1.ref}>
          <div className="pill" style={{ display: "inline-flex", marginBottom: 20 }}>
            <span className="pill-dot" /> WHO WE ARE
          </div>
          <h2 className="about-content-title">Three decades of<br /><span>building trust</span></h2>
          <p className="about-content-text">
            Infinite Holdings Limited was incorporated on April 13 1989 under the leadership of late
            LT COL O. A. WILLIAMS (RTD). We are a unique organization with extensive reach in various
            aspects of electronic security, radio/microwave communications, ICT and fire/safety systems.
          </p>
          <p className="about-content-text">
            Our more than two decades of practice in the industry has made us a prime source for
            state-of-the-art security, protection and communication equipment to be used by
            governments, industries, law enforcement agencies, financial institutions, oil and gas firms,
            construction companies and the private individuals. Our reputation for sophisticated
            systems and services to counter corporate espionage, consumer pilferage, drug trafficking,
            terrorism and the general threat to security and privacy has been built on our many years
            of experience in advanced concepts and technology. Our board of consultants comprise of
            security experts from governments, from the military, from law enforcement agencies,
            from public and private industries. Their unique knowledge of individualized needs to
            provide clients with a tailor made program is coupled with a superior back-up team of
            engineers and technicians who advise, provide on sight training and insure quality
            effectiveness of each and every products.
          </p>
          <p className="about-content-text">
            We combine access to technology from best-in-class manufacturers with expertise in
            solution design, offering intelligent solutions that protect assets and improve business
            performance. We work closely with system integrators, consultants and vendors to deliver
            superior value for end-users.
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