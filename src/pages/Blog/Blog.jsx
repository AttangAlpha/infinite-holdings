import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { IMG } from "../../constants/images";
import "./Blog.css";

const featured = {
  category: "Editor's Pick",
  date: "Apr 18, 2026",
  read: "8 min read",
  titleStart: "The future of security is AI-powered",
  titleEnd: "how intelligent surveillance is reshaping Nigerian cities",
  desc: "From license plate recognition at borders to facial recognition in banks, AI-driven CCTV is quietly transforming how we think about urban safety. Here's what you need to know.",
  img: IMG.blogCCTVFuture,
};

const posts = [
  { tag: "CCTV", cat: "surveillance", img: IMG.blogPost1, date: "Apr 12", read: "6 min", author: "A. Okoro", avatar: IMG.author1,
    title: "Choosing the right CCTV system for your business in 2026",
    excerpt: "A practical breakdown of IP vs Analogue HD, storage options, and what to budget for a production-grade installation." },
  { tag: "Solar", cat: "energy", img: IMG.blogPost2, date: "Apr 08", read: "5 min", author: "F. Bello", avatar: IMG.author2,
    title: "Solar ROI in Nigeria: when off-grid pays for itself",
    excerpt: "With rising diesel costs and NEPA uncertainty, we crunch the numbers on hybrid solar systems for SMEs and homes." },
  { tag: "Access Control", cat: "security", img: IMG.blogPost3, date: "Apr 02", read: "7 min", author: "C. Eze", avatar: IMG.author3,
    title: "Biometric vs RFID: which access system fits your facility?",
    excerpt: "From fingerprint scanners to face-ID turnstiles, we compare five access control modalities across cost and reliability." },
  { tag: "Fire Safety", cat: "safety", img: IMG.blogPost4, date: "Mar 28", read: "4 min", author: "T. Adeyemi", avatar: IMG.author4,
    title: "Why FM-200 suppression beats water sprinklers in data centers",
    excerpt: "A look at modern fire suppression chemistry — what's legal, what's effective, and what server rooms actually need." },
  { tag: "Tracking", cat: "fleet", img: IMG.blogPost5, date: "Mar 22", read: "6 min", author: "K. Mohammed", avatar: IMG.author5,
    title: "GPS fleet tracking: reducing fuel theft by 40% in logistics",
    excerpt: "How real-time monitoring and geo-fencing are saving Nigerian fleet managers millions annually." },
  { tag: "Industry", cat: "news", img: IMG.blogPost6, date: "Mar 15", read: "9 min", author: "O. Uche", avatar: IMG.author6,
    title: "ATEX-certified comms: why oil & gas teams won't use standard radios",
    excerpt: "Intrinsic safety explained — plus our field guide to choosing ATEX radios for hazardous environments." },
];

const filters = ["All", "CCTV", "Solar", "Access Control", "Fire Safety", "Tracking"];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const r = useScrollReveal();

  const filtered = filter === "All"
    ? posts
    : posts.filter((p) => p.tag === filter);

  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero-shell">
          <div className="page-breadcrumb">
            <span>Home</span><span>/</span><span className="curr">Insights</span>
          </div>
          <h1 className="page-hero-title">Security <em>insights</em><br />& industry perspectives</h1>
          <p className="page-hero-desc">
            News, field stories and expert guides from our engineers. Stay ahead of the curve on security, safety and power technology trends in Nigeria and Africa.
          </p>
        </div>
      </section>

      <section className="blog-featured">
        <div className="blog-shell">
          <div className="blog-featured-card">
            <div className="blog-featured-img">
              <img src={featured.img} alt="Featured article" />
            </div>
            <div className="blog-featured-content">
              <div className="blog-featured-label">{featured.category}</div>
              <div className="blog-featured-meta">
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.read}</span>
              </div>
              <h2 className="blog-featured-title">
                {featured.titleStart}: <em>{featured.titleEnd}</em>
              </h2>
              <p className="blog-featured-desc">{featured.desc}</p>
              <button className="blog-featured-read">
                Read the full story <FiArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-grid-section">
        <div className="blog-shell">
          <div className={`section-head ${r.className}`} ref={r.ref}>
            <div className="pill" style={{ display: "inline-flex" }}>
              <span className="pill-dot" /> Latest Articles
            </div>
            <h2 className="section-title">Recent <em>posts</em></h2>
          </div>

          <div className="blog-filter">
            {filters.map((f) => (
              <button
                key={f}
                className={`blog-filter-btn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {filtered.map((post) => (
              <article key={post.title} className="blog-card">
                <div className="blog-card-img">
                  <img src={post.img} alt={post.title} loading="lazy" />
                  <span className="blog-card-tag">{post.tag}</span>
                </div>
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>{post.date}</span>
                    <span>{post.read}</span>
                  </div>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="blog-card-foot">
                    <div className="blog-card-author">
                      <img src={post.avatar} alt={post.author} className="blog-card-avatar" loading="lazy" />
                      <span className="blog-card-author-name">{post.author}</span>
                    </div>
                    <span className="blog-card-arrow"><FiArrowUpRight size={13} /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter-shell">
          <div className="newsletter-box">
            <div className="pill" style={{ display: "inline-flex" }}>
              <span className="pill-dot" /> Stay Informed
            </div>
            <h3 className="section-title" style={{ marginTop: 18, fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Get <em>weekly insights</em><br />in your inbox
            </h3>
            <p style={{ color: "var(--ink-soft)", marginTop: 14, maxWidth: 480, margin: "14px auto 0", lineHeight: 1.7 }}>
              Join 5,000+ security professionals reading our weekly briefing. No spam, no fluff — just expert analysis.
            </p>
            <div className="newsletter-form">
              <input className="newsletter-input" placeholder="your@email.com" type="email" />
              <button className="btn btn-gold">
                Subscribe <span className="btn-arrow"><FiArrowUpRight size={13} /></span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
