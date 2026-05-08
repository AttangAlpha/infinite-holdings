import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { FiArrowUpRight, FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import HelloCTA from "../../components/HelloCTA/HelloCTA";
import { services } from "../../constants/services";
import "./ServiceDetail.css";

export default function ServiceDetail({ navigate }) {
    const { slug } = useParams();
    const svc = services.find((s) => s.slug === slug);
    const r1 = useScrollReveal();

    useEffect(() => {
        if (!svc) navigate("/services");
    }, [svc, navigate]);

    if (!svc) return null;

    const Icon = svc.Icon;
    const related = services.filter((s) => s.id !== svc.id);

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
                        <h2 className="section-title">Top picks in <em>{svc.chip}</em></h2>
                    </div>
                    <div className="prod-grid">
                        {svc.products.map((p) => (
                            <div key={p.name} className="prod-mini">
                                <button className="prod-mini-arrow"><FiArrowUpRight size={14} /></button>
                                <span className="prod-mini-tag">{p.tag}</span>
                                <div className="prod-mini-name">{p.name}</div>
                                <p className="prod-mini-desc">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* RELATED SERVICES */}
            <section className="sd-related">
                <div className="container">
                    <div className="section-head">
                        <div className="pill" style={{ display: "inline-flex" }}>
                            <span className="pill-dot" /> More Services
                        </div>
                        <h2 className="section-title">Explore other <em>solutions</em></h2>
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