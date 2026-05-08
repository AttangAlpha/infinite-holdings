import { FiCheckCircle } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutIndustries.css";

const industries = [
  "Banks & Finance",
  "Government",
  "Oil & Gas",
  "Hospitals",
  "Schools & Universities",
  "Hotels & Hospitality",
  "Factories",
  "Shopping Centres",
  "Religious Buildings",
  "Stadiums",
  "Transport & Logistics",
  "Prisons",
  "Residential Estates",
  "Telecommunications",
];

export default function AboutIndustries() {
  const r = useScrollReveal();

  return (
    <section className="about-industries">
      <div className="container about-industries-shell">
        <div className={`about-industries-text ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Industries Served
          </div>
          <h2 className="section-title">Sectors we've <span>secured</span></h2>
          <p className="about-industries-sub">
            Across three decades, our systems have been deployed in mission-critical environments — from financial institutions to oil rigs, classrooms to control rooms.
          </p>
          <p className="about-industries-quote">
            "If you can conceive it, we can deliver it."
          </p>
        </div>

        <div className="about-industries-list">
          {industries.map((ind) => (
            <div key={ind} className="about-industry-tag">
              <FiCheckCircle className="about-industry-icon" />
              {ind}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}