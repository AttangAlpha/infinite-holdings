import { FiArrowUpRight } from "react-icons/fi";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import "./BlogPostList.css";

export default function BlogPostList({ posts, loading, error, navigate }) {
  const r = useScrollReveal();

  const goToPost = (slug) => {
    navigate(`/blog/${slug}`);
    window.scrollTo(0, 0);
  };

  return (
    <section className="blog-list-section">
      <div className="container">
        <div className={`section-head ${r.className}`} ref={r.ref}>
          <div className="pill" style={{ display: "inline-flex" }}>
            <span className="pill-dot" /> Latest Articles
          </div>
          <h2 className="section-title">Recent <em>posts</em></h2>
        </div>

        {loading && (
          <p className="blog-list-status">Loading posts…</p>
        )}

        {error && (
          <p className="blog-list-status blog-list-status-error">Couldn't load posts: {error}</p>
        )}

        {!loading && !error && (
          <div className="blog-list">
            {posts.map((post, i) => (
              <article
                key={post.slug}
                className="blog-list-item"
                onClick={() => goToPost(post.slug)}
              >
                <span className="blog-list-num">{String(i + 1).padStart(2, "0")}</span>

                <div className="blog-list-thumb">
                  <img src={post.img} alt={post.title} loading="lazy" />
                </div>

                <div className="blog-list-content">
                  <div className="blog-list-meta">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.read}</span>
                    <span>·</span>
                    <span>{post.author}</span>
                  </div>
                  <h3 className="blog-list-title">{post.title}</h3>
                  <p className="blog-list-excerpt">{post.excerpt}</p>
                </div>

                <span className="blog-list-arrow"><FiArrowUpRight size={16} /></span>
              </article>
            ))}

            {posts.length === 0 && (
              <div className="blog-empty">
                <p className="blog-empty-title">The blog is bare.</p>
                <p className="blog-empty-sub">No other posts yet — check back soon.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}