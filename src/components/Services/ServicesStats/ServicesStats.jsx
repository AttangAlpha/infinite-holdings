import "./ServicesStats.css";

const stats = [
  { num: "35+", label: "Years of expertise" },
  { num: "12", label: "Service categories" },
  { num: "100+", label: "Countries via InfiniTrack" },
  { num: "24/7", label: "Support availability" },
];

export default function ServicesStats() {
  return (
    <section className="svc-stats">
      <div className="container">
        <div className="svc-stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="svc-stat">
              <div className="svc-stat-num">{s.num}</div>
              <div className="svc-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}