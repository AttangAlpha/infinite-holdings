import { FiCheckCircle } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./ServicesIndustries.css";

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

export default function ServicesIndustries() {
  const r = useScrollReveal();

  return (
    <section className="svc-industries">
      <div className="container">
        <div className="svc-industries-shell">
          <div className={`svc-industries-text ${r.className}`} ref={r.ref}>
            <div className="pill" style={{ display: "inline-flex" }}>
              <span className="pill-dot" /> Industries Served
            </div>
            <h2 className="section-title">Sectors we've <span>secured</span></h2>
            <p className="section-lead">
              Across three decades, our systems have been deployed in mission-critical environments — from financial institutions to oil rigs, classrooms to control rooms.
            </p>
            <p className="svc-industries-quote">
              "If you can conceive it, we can deliver it."
            </p>
          </div>

          <div className="svc-industries-list">
            {industries.map((ind) => (
              <div key={ind} className="svc-industry-tag">
                <FiCheckCircle className="svc-industry-icon" />
                {ind}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}