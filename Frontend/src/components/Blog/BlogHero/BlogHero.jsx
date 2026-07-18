import { FiArrowUpRight } from "react-icons/fi";
import "./BlogHero.css";

export default function BlogHero({ featured, loading, error, navigate }) {
  const goToPost = (slug) => {
    navigate(`/blog/${slug}`);
    window.scrollTo(0, 0);
  };

  // While loading, on error, or if there's simply no featured post yet,
  // fall back to a plain text hero so the page never breaks.
  if (loading || error || !featured) {
    return (
      <section className="blog-hero blog-hero-fallback">
        <div className="container">
          <div className="pill blog-hero-pill">
            <span className="pill-dot" /> Insights & Field Notes
          </div>
          <h1 className="blog-hero-fallback-title">
            Security <span>insights</span> & industry perspectives.
          </h1>
        </div>
      </section>
    );
  }

  return (
    <section
      className="blog-hero"
      style={{ backgroundImage: `url(${featured.img})` }}
      onClick={() => goToPost(featured.slug)}
    >
      <div className="blog-hero-overlay" />

      <div className="blog-hero-content">
        <div className="pill blog-hero-pill">
          <span className="pill-dot" /> Featured Post
        </div>

        <h1 className="blog-hero-title">{featured.title}</h1>
        <p className="blog-hero-excerpt">{featured.excerpt}</p>

        <div className="blog-hero-foot">
          <div className="blog-hero-author">
            {featured.avatar && <img src={featured.avatar} alt={featured.author} />}
            <div>
              <div className="blog-hero-author-name">{featured.author}</div>
              <div className="blog-hero-meta">{featured.date} · {featured.read}</div>
            </div>
          </div>

          <button
            className="blog-hero-read"
            onClick={(e) => { e.stopPropagation(); goToPost(featured.slug); }}
          >
            Read the full story <FiArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}