import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./ServicesBrands.css";

const brands = [
  { name: "Hikvision", category: "CCTV" },
  { name: "Motorola", category: "Two-Way Radio" },
  { name: "Apollo", category: "Access Control" },
  { name: "Paxton", category: "Access Control" },
  { name: "ZKTeco", category: "Biometrics" },
  { name: "Gent", category: "Fire Alarms" },
  { name: "Delta", category: "UPS & Power" },
  { name: "Victron", category: "Inverters" },
  { name: "Amaron", category: "Batteries" },
  { name: "Icom", category: "Radio" },
  { name: "Kenwood", category: "Radio" },
  { name: "InfiniTrack", category: "GPS Tracking" },
];

export default function ServicesBrands() {
  const r = useScrollReveal();

  return (
    <section className="svc-brands">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Trusted Partnerships
          </div>
          <h2 className="section-title">World-class brands,<br /><span>locally deployed</span></h2>
          <p className="section-lead">
            We represent the most reliable technology providers in each category — chosen for product quality, longevity, and support across African terrains.
          </p>
        </div>

        <div className="svc-brand-grid">
          {brands.map((b) => (
            <div key={b.name} className="svc-brand-card">
              <div className="svc-brand-name">{b.name}</div>
              <div className="svc-brand-cat">{b.category}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}