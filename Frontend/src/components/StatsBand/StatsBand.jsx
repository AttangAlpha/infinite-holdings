import "./StatsBand.css";

const stats = [
  { num: "35", suffix: "+", label: "Years of engineering excellence" },
  { num: "10K", suffix: "+", label: "Projects delivered across Africa" },
  { num: "1000", suffix: "+", label: "Global partners & suppliers" },
  { num: "24/7", suffix: "", label: "Active support & monitoring" },
];

export default function StatsBand() {
  return (
    <section className="stats-band">
      <div className="container">
        <div className="stats-band-inner">
          {stats.map((s) => (
            <div key={s.label} className="stat-cell">
              <div className="stat-num">{s.num}<em>{s.suffix}</em></div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}