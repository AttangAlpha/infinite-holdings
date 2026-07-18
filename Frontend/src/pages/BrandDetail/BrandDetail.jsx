import { useParams } from "react-router-dom";
import { BRAND_PARTNERS } from "../../constants/brandPartners";
import "./BrandDetail.css";

function initials(name) {
  return name
    .split(" ")
    .filter((w) => /[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function BrandDetail({ navigate }) {
  const { slug } = useParams();
  const brand = BRAND_PARTNERS.find((b) => b.slug === slug);

  if (!brand) {
    return (
      <section className="brand-detail-notfound">
        <div className="container">
          <h1 className="section-title">Brand not found</h1>
          <p className="home-section-sub">We couldn't find a partner by that name.</p>
          <button
            className="btn btn-gold"
            onClick={() => { navigate(""); window.scrollTo(0, 0); }}
          >
            Back to home
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="brand-detail">
      <section className="brand-detail-hero">
        <div className="container brand-detail-hero-shell">
          <div className="brand-detail-logo-frame">
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextSibling.style.display = "flex"; }}
            />
            <div className="brand-detail-logo-fallback">{initials(brand.name)}</div>
          </div>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> {brand.category}
          </div>
          <h1 className="about-hero-title" style={{ marginTop: 18 }}>
            {brand.name}
          </h1>
          <p className="brand-detail-tagline">{brand.tagline}</p>
          <p className="about-content-text brand-detail-desc">{brand.description}</p>
        </div>
      </section>

      <section className="brand-detail-products">
        <div className="container">
          {brand.products.map((p, i) => (
            <div key={p.name} className={`brand-product-row ${i % 2 === 1 ? "reverse" : ""}`}>
              <div className="brand-product-media">
                <img src={p.image} alt={p.name} loading="lazy" />
              </div>
              <div className="brand-product-text">
                <div className="brand-product-num">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="brand-product-title">{p.name}</h3>
                <p className="brand-product-blurb">{p.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="brand-detail-cta">
        <div className="container brand-detail-cta-shell">
          <h2 className="section-title">
            Want <span>{brand.name}</span> on your next project?
          </h2>
          <p className="home-section-sub" style={{ margin: "0 auto 30px" }}>
            Talk to our team about specifying, sourcing and installing {brand.name} hardware for your site.
          </p>
          <button
            className="btn btn-gold"
            onClick={() => { navigate("contact"); window.scrollTo(0, 0); }}
          >
            Contact Our Team
          </button>
        </div>
      </section>
    </div>
  );
}