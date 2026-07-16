import { useState } from "react";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { CLIENT_LOGOS } from "../../../constants/images";
import "./AboutClients.css";

function initials(name) {
  const words = name.split(",")[0].split(" ").filter((w) => /[A-Za-z]/.test(w));
  const skip = new Set(["of", "the", "and", "&", "du", "de", "int'l", "plc", "ltd"]);
  const picked = words.filter((w) => !skip.has(w.toLowerCase()));
  const source = picked.length ? picked : words;
  return source.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

function ClientChip({ name, logo }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="client-chip">
      {!failed ? (
        <img
          className="client-logo-img"
          src={logo}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="client-logo-fallback">{initials(name)}</div>
      )}
    </div>
  );
}

export default function AboutClients() {
  const r = useScrollReveal();

  return (
    <section className="clients-section">
      <div className="container">
        <div className={`clients-header ${r.className}`} ref={r.ref}>
          <div>
            <div className="pill" style={{ display: "inline-flex" }}>
              <span className="pill-dot" /> Trusted Nationwide
            </div>
            <h2 className="section-title" style={{ marginTop: 18 }}>
              Clients who've <span>put us to work</span>
            </h2>
          </div>
          <div className="clients-stat">
            <div className="clients-stat-num">{CLIENT_LOGOS.length}+</div>
            <div className="clients-stat-label">Corporate projects<br />completed across Nigeria<br />& the Sub-Region</div>
          </div>
        </div>

        <div className="clients-grid">
          {CLIENT_LOGOS.map(({ name, logo }) => (
            <ClientChip key={name} name={name} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
}