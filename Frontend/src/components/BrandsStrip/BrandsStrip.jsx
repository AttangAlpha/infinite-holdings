import "./BrandsStrip.css";

const brands = [
  { src: "/images/hikvisionLogo.png", name: "Hikvision" },
  { src: "/images/motorolaLogo.png", desc: "Motorola Logo" },
  { src: "/images/zktecoLogo.png", desc: "ZKTeco Logo" },
  { src: "/images/victronLogo.png", desc: "Victron Logo" },
  { src: "/images/deltaLogo.png", desc: "Delta Logo" },
  { src: "", desc: "Apollo Logo" },
  { src: "/images/boschLogo.png", desc: "Bosch Logo" },
  { src: "/images/icomLogo.png", desc: "Icom Logo" },
  { src: "/images/paxtonLogo.png", desc: "Paxton Logo" },
  { src: "/images/kenwoodLogo.png", desc: "Kenwood Logo" },
  { src: "/images/samsungLogo.png", desc: "Samsung Logo" },
  { src: "", desc: "Gent Logo" },
];

export default function BrandsStrip() {
  const doubled = [...brands, ...brands];

  return (
    <section className="brands">
      <div className="container">
        <div className="brands-label">
          Trusted by <em>10,000+</em> partners & projects across Nigeria and Africa
        </div>
      </div>
      <div className="brands-marquee">
        <div className="brands-track">
          {doubled.map((b, i) => (
            <div key={i} className="brand-item">
              <figure className="brand-logo">
                <img src={b.src} alt={b.desc} />
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
