import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-bg" aria-hidden="true">
        <div className="contact-hero-grid" />
        <div className="contact-hero-glow" />
        <div className="contact-hero-watermark">TALK</div>
      </div>

      <div className="container contact-hero-shell">
        <div className="contact-hero-main">
          <div className="pill contact-hero-pill">
            <span className="pill-dot" /> 24/7 Emergency Support — Nationwide
          </div>

          <h1 className="contact-hero-title">
            Let's start <span>something</span>
            <br />secure.
          </h1>

          <p className="contact-hero-desc">
            Whether you need a quote, a consultation, or emergency support — our team responds within hours, not days. Here's how to reach us.
          </p>
        </div>
      </div>
    </section>
  );
}