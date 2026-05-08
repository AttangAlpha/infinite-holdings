import { useState } from "react";
import { FiHeart, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { HiStar } from "react-icons/hi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { IMG } from "../../constants/images";
import "./ProductCarousel.css";

const products = [
  { id: 1, img: IMG.prodCCTV, badge: "Bestseller", name: "Hikvision 4K IP Camera System", rating: "4.9", users: "500+ deploys", price: "₦125,000" },
  { id: 2, img: IMG.prodAccess, badge: "New", name: "ZKTeco Biometric Access Panel", rating: "4.8", users: "300+ deploys", price: "₦95,000" },
  { id: 3, img: IMG.prodFire, badge: "Premium", name: "FM-200 Fire Suppression Kit", rating: "4.9", users: "200+ deploys", price: "₦380,000" },
  { id: 4, img: IMG.prodSolar, badge: "Trending", name: "Solar 5KW Pure Sine Inverter", rating: "4.7", users: "800+ deploys", price: "₦650,000" },
  { id: 5, img: IMG.prodRadio, badge: "Bestseller", name: "Motorola DP4000e Digital Radio", rating: "5.0", users: "450+ deploys", price: "₦185,000" },
  { id: 6, img: IMG.prodTracking, badge: "New", name: "MDVR GPS Fleet Tracking Kit", rating: "4.8", users: "250+ deploys", price: "₦145,000" },
];

export default function ProductCarousel() {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState({});
  const r = useScrollReveal();

  const next = () => setIndex((p) => Math.min(p + 1, products.length - 3));
  const prev = () => setIndex((p) => Math.max(p - 1, 0));

  const toggleSave = (e, id) => {
    e.stopPropagation();
    setSaved((s) => ({ ...s, [id]: !s[id] }));
  };

  return (
    <section className="products">
      <div className="products-head">
        <div className="products-head-left">
          <div className="pill" style={{ marginBottom: 16, display: "inline-flex" }}>
            <span className="pill-dot" /> Our Solutions
          </div>
          <h2 className="section-title">
            Best <em>in-class products</em>,<br />
            built for your security
          </h2>
        </div>
        <div className="products-nav">
          <button className="prod-nav-btn" onClick={prev}><FiChevronLeft /></button>
          <button className="prod-nav-btn" onClick={next}><FiChevronRight /></button>
        </div>
      </div>

      <div className={r.className} ref={r.ref}>
        <div className="products-track-wrap">
          <div className="products-track" style={{ transform: `translateX(calc(${-index * (100 / 3)}% - ${index * 8}px))` }}>
            {products.map((p) => (
              <div key={p.id} className="prod-card">
                <div className="prod-img-wrap">
                  <img src={p.img} alt={p.name} className="prod-img" loading="lazy" />
                  <div className="prod-badge">{p.badge}</div>
                  <button className={`prod-save ${saved[p.id] ? "saved" : ""}`} onClick={(e) => toggleSave(e, p.id)}>
                    <FiHeart fill={saved[p.id] ? "currentColor" : "none"} size={15} />
                  </button>
                </div>
                <div className="prod-info">
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-meta">
                    <div className="prod-meta-left">
                      <HiStar className="prod-star" />
                      <span className="prod-rating-num">{p.rating}</span>
                      <span className="prod-users">· {p.users}</span>
                    </div>
                    <div className="prod-price-val">{p.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
