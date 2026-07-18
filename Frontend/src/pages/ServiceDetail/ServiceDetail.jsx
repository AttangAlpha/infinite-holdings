import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiArrowUpRight, FiArrowLeft, FiCheckCircle, FiX } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import HelloCTA from "../../components/HelloCTA/HelloCTA";
import { services } from "../../constants/services";
import "./ServiceDetail.css";

export default function ServiceDetail({ navigate }) {
    const { slug } = useParams();
    const svc = services.find((s) => s.slug === slug);
    const r1 = useScrollReveal();
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        if (!svc) navigate("/services");
    }, [svc, navigate]);

    // Reset any open product overlay whenever the service page itself changes.
    useEffect(() => {
        setActiveIndex(null);
    }, [slug]);

    // Close on Escape, and lock background scroll while the overlay is open.
    useEffect(() => {
        if (activeIndex === null) return;

        const onKeyDown = (e) => {
            if (e.key === "Escape") setActiveIndex(null);
        };
        document.addEventListener("keydown", onKeyDown);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = prevOverflow;
        };
    }, [activeIndex]);

    if (!svc) return null;

    const Icon = svc.Icon;
    const related = services.filter((s) => s.id !== svc.id);
    const activeProduct = activeIndex !== null ? svc.products[activeIndex] : null;

    return (
        <div className="page service-detail-page">
            {/* HERO — image as full background */}
            <section className="sd-hero" style={{ backgroundImage: `url(${svc.img})` }}>
                <div className="sd-hero-overlay" />
                <div className="container">
                    <button className="sd-back" onClick={() => navigate("/services")}>
                        <FiArrowLeft size={14} /> All Services
                    </button>

                    <div className="sd-hero-content">
                        <div className="sd-hero-chip">
                            <span className="sd-hero-chip-icon"><Icon /></span>
                            {svc.chip}
                        </div>
                        <h1 className="sd-hero-title">
                            {svc.title} <br /> <span>{svc.title2}</span>
                        </h1>
                        <p className="sd-hero-desc">{svc.short}</p>
                    </div>
                </div>
            </section>

            {/* CONTENT BODY */}
            <section className="sd-content">
                <div className="container">
                    <div className="sd-content-wrap">
                        <p className="sd-intro">{svc.detail.intro}</p>

                        {svc.detail.sections.map((sec, i) => (
                            <div key={i} className="sd-section">
                                <h2 className="sd-section-head">{sec.heading}</h2>

                                {sec.items && (
                                    <ul className="sd-section-list">
                                        {sec.items.map((item) => (
                                            <li key={item}>
                                                <FiCheckCircle className="sd-section-list-icon" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {sec.body && <p className="sd-section-body">{sec.body}</p>}
                            </div>
                        ))}

                        <div className="sd-cta-card">
                            <div className="sd-cta-text">
                                <h3>Ready to implement this solution?</h3>
                                <p>Our expert team is standing by to design a custom system for your specific needs.</p>
                            </div>
                            <button
                                className="btn btn-gold sd-cta-btn"
                                onClick={() => navigate("/contact")}
                            >
                                Get a Free Quote
                                <span className="btn-arrow"><FiArrowUpRight size={14} /></span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* PRODUCTS */}
            <section className="sd-products">
                <div className="container">
                    <div className={`section-head ${r1.className}`} ref={r1.ref}>
                        <div className="pill" style={{ display: "inline-flex" }}>
                            <span className="pill-dot" /> Featured Products
                        </div>
                        <h2 className="section-title">Top picks in <span>{svc.chip}</span></h2>
                    </div>
                    <div className="prod-grid">
                        {svc.products.map((p, i) => (
                            <button
                                key={p.name}
                                type="button"
                                className="prod-mini"
                                onClick={() => setActiveIndex(i)}
                                aria-label={`View details for ${p.name}`}
                            >
                                <img className="prod-mini-img" src={p.image} alt={p.name} loading="lazy" />
                                <span className="prod-mini-tag prod-mini-tag-float">{p.tag}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {activeProduct && (
                <div className="prod-modal-backdrop" onClick={() => setActiveIndex(null)}>
                    <div className="prod-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="prod-modal-close" onClick={() => setActiveIndex(null)} aria-label="Close">
                            <FiX />
                        </button>

                        <img className="prod-modal-img" src={activeProduct.image} alt={activeProduct.name} />

                        <div className="prod-modal-overlay">
                            <span className="prod-mini-tag">{activeProduct.tag}</span>
                            <h3 className="prod-modal-name">{activeProduct.name}</h3>
                            <p className="prod-modal-desc">{activeProduct.desc}</p>
                            <button
                                type="button"
                                className="prod-modal-cta"
                                onClick={() => navigate("/contact")}
                            >
                                Get a Quote <FiArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* RELATED SERVICES */}
            <section className="sd-related">
                <div className="container">
                    <div className="section-head">
                        <div className="pill" style={{ display: "inline-flex" }}>
                            <span className="pill-dot" /> More Services
                        </div>
                        <h2 className="section-title">Explore other <span>solutions</span></h2>
                    </div>
                    <div className="sd-related-grid">
                        {related.map((s) => {
                            const RelIcon = s.Icon;
                            return (
                                <article
                                    key={s.id}
                                    className="sd-related-card"
                                    onClick={() => navigate(`/services/${s.slug}`)}
                                >
                                    <div className="sd-related-media">
                                        <img src={s.img} alt={s.title} />
                                    </div>
                                    <div className="sd-related-body">
                                        <span className="sd-related-icon"><RelIcon /></span>
                                        <h4>{s.title}</h4>
                                        <FiArrowUpRight size={16} className="sd-related-arrow" />
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <HelloCTA navigate={navigate} />
        </div>
    );
}