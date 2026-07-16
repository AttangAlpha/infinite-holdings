import { FiUser } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./AboutLeadership.css";

const officers = [
  {
    name: "Archibong A. Williams",
    role: "Chief Operating Officer",
    bio: "Part of Infinite Holdings since its founding in 1989. A Mass Communications graduate of the University of Lagos, trained by Apollo Security (California), Communication & Control Systems LLC (New York), Quark Incorporated (New York) and Global Safety & Security Inc (Florida). Oversees day-to-day operations, strategic installations, systems programming and troubleshooting across our sites nationwide.",
  },
  {
    name: "Tunde Asehinde",
    role: "Technical Director",
    bio: "Holds a Higher National Diploma in Electrical and Electronic Engineering from Portsmouth Polytechnic, Hampshire (1979). Factory-certified by Zeta Alarm Systems (Swansea, UK), Norbain Security (Berkshire, UK) and Caradon Gent (Leicester, UK). With Infinite Holdings since 2000, he has led major deployments including CCTV, fire and burglary alarm systems across Access Bank's national branch network.",
  },
  {
    name: "Ezeaka Chibuenyim",
    role: "Assistant Team Leader, ICT",
    bio: "Trained at Gateway Polytechnic, Ogun State and NIIT Lagos, with certifications in Computer Engineering, eCommerce and Telecommunications. Brings deep expertise in network protocols, Cisco technologies and IP deployment, leading engineering teams through complex installations across CCTV, access control, ICT and public address platforms.",
  },
];

export default function AboutLeadership() {
  const r = useScrollReveal();

  return (
    <section className="leadership-section">
      <div className="container leadership-shell">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Leadership
          </div>
          <h2 className="section-title">The people behind <span>the projects</span></h2>
          <p className="leadership-sub">
            Decades of hands-on field experience and international certification sit at the core of every installation we deliver.
          </p>
        </div>

        <div className="leadership-grid">
          {officers.map((o) => (
            <div key={o.name} className="leadership-card">
              <div className="leadership-avatar"><FiUser /></div>
              <div className="leadership-name">{o.name}</div>
              <div className="leadership-role">{o.role}</div>
              <p className="leadership-bio">{o.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}