import { FaLandmark, FaHospital, FaIndustry, FaPlane, FaSchool, FaHotel, FaOilCan, FaUniversity } from "react-icons/fa";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { IMG } from "../../constants/images";
import "./IndustriesSection.css";

const industries = [
  { icon: <FaLandmark />, name: "Banking", desc: "Enterprise-grade surveillance for financial institutions.", img: "/images/indBanking.webp" },
  { icon: <FaHospital />, name: "Healthcare", desc: "24/7 monitoring protecting patients and staff.", img: "/images/indHealth.webp" },
  { icon: <FaIndustry />, name: "Industrial", desc: "Mission-critical security for factories and plants.", img: "/images/indIndustrial.webp" },
  { icon: <FaPlane />, name: "Aviation", desc: "Certified systems for airports and terminals.", img: "/images/indAviation.webp" },
  { icon: <FaSchool />, name: "Education", desc: "Safe campuses with smart access control.", img: "/images/indEducation.webp" },
  { icon: <FaHotel />, name: "Hospitality", desc: "Premium guest experience with robust security.", img: "/images/indHospitality.webp" },
  { icon: <FaOilCan />, name: "Oil & Gas", desc: "ATEX-certified gear for hazardous sites.", img: "/images/indOil.webp" },
  { icon: <FaUniversity />, name: "Government", desc: "High-security installations for agencies.", img: "/images/indGovt.webp" },
];

export default function IndustriesSection() {
  const r = useScrollReveal();
  return (
    <section className="industries">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Industries We Serve
          </div>
          <h2 className="section-title">Trusted across <span>every industry</span> that Nigeria runs on</h2>
          <p className="section-lead">From banking halls to oil rigs, we design security systems tailored to the unique challenges of each sector.</p>
        </div>
        <div className="ind-grid">
          {industries.map((ind) => (
            <div key={ind.name} className="ind-card">
              <img src={ind.img} alt={ind.name} className="ind-img" loading="lazy" />
              <div className="ind-overlay" />
              <div className="ind-content">
                <div className="ind-icon">{ind.icon}</div>
                <div className="ind-name">{ind.name}</div>
                <p className="ind-desc">{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}