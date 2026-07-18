import { FiArrowUpRight } from "react-icons/fi";
import "./BlogNewsletter.css";

export default function BlogNewsletter() {
  return (
    <section className="blog-newsletter">
      <div className="container blog-newsletter-shell">
        <div className="blog-newsletter-box">
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Stay Informed
          </div>
          <h3 className="section-title blog-newsletter-title">
            Get <span>weekly insights</span><br />in your inbox
          </h3>
          <p className="blog-newsletter-desc">
            Join 5,000+ security professionals reading our weekly briefing. No spam, no fluff — just expert analysis.
          </p>
          <div className="blog-newsletter-form">
            <input className="blog-newsletter-input" placeholder="your@email.com" type="email" />
            <button className="btn btn-gold">
              Subscribe <span className="btn-arrow"><FiArrowUpRight size={13} /></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}