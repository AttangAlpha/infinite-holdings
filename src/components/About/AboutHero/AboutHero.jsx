import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="about-hero-bg" aria-hidden="true">
        <div className="about-hero-grid" />
        <div className="about-hero-glow" />
        <div className="about-hero-watermark">1989</div>
      </div>

      <div className="container about-hero-shell">
        <div className="about-hero-main">
          <div className="pill about-hero-pill">
            <span className="pill-dot" /> Est. 1989 — Lagos, Nigeria
          </div>

          <h1 className="about-hero-title">
            Engineered <span>with purpose</span>
            <br />since nineteen eighty-nine.
          </h1>

          <p className="about-hero-desc">
            We are Infinite Holdings — a Nigerian company with three decades of proven expertise in delivering world-class security, safety and energy solutions across the continent.
          </p>
        </div>

        <aside className="about-hero-visual" aria-label="Engineering at Infinite Holdings">
          <div className="about-hero-visual-frame">
            <img
              src="/images/aboutIMG1.jpeg"
              alt="Infinite Holdings engineering team at work"
              className="about-hero-visual-img"
            />
            <div className="about-hero-visual-tag">
              <span className="about-hero-visual-tag-dot" />
              Engineering in motion
            </div>
            <div className="about-hero-visual-badge">
              <div className="about-hero-visual-badge-num">35<em>+</em></div>
              <div className="about-hero-visual-badge-label">Years delivering<br />across Africa</div>
            </div>
          </div>
          <div className="about-hero-visual-accent" aria-hidden="true" />
        </aside>
      </div>
    </section>
  );
}