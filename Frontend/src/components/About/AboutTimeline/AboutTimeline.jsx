import { FiStar } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutTimeline.css";

const milestones = [
  { year: "1989", title: "Founded in Lagos", desc: "Started as a small security solutions provider serving the local market." },
  { year: "1995", title: "CCTV & Electronics expansion", desc: "Grew into electronic security systems with international brand partnerships." },
  { year: "2003", title: "Renewable energy division", desc: "Launched solar and inverter solutions ahead of Nigeria's energy revolution." },
  { year: "2010", title: "GPS tracking solutions", desc: "Introduced vehicle and asset tracking for the growing logistics sector." },
  { year: "2015", title: "InfiniTrack partnership", desc: "Connected our platform to a global tracking network serving 100+ countries." },
  { year: "2020", title: "IoT & digital transformation", desc: "Integrated smart analytics, cloud management and AI-powered surveillance." },
  { year: "2024", title: "35 Years of excellence", desc: "Serving Nigeria and Sub-Saharan Africa with unwavering commitment.", active: true },
];

function TimelineItem({ item }) {
  const r = useScrollReveal();
  return (
    <div className={`tl-item ${item.active ? "active" : ""} ${r.visible ? "in" : ""}`} ref={r.ref}>
      <div className="tl-dot">{item.active ? <FiStar /> : "•"}</div>
      <div className="tl-year">{item.year}</div>
      <div className="tl-content">
        <div className="tl-title">{item.title}</div>
        <div className="tl-desc">{item.desc}</div>
      </div>
    </div>
  );
}

export default function AboutTimeline() {
  const r = useScrollReveal();

  return (
    <section className="timeline-section">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Our Journey
          </div>
          <h2 className="section-title">Milestones that<br /><em>defined us</em></h2>
        </div>
        <div className="timeline">
          {milestones.map((m) => <TimelineItem key={m.year} item={m} />)}
        </div>
      </div>
    </section>
  );
}