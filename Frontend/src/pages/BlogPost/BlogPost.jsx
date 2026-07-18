import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { api } from "../../services/api";
import "./BlogPost.css";

export default function BlogPost({ navigate }) {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    api.getPost(slug)
      .then(setPost)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
    return <div className="blog-post-status">Loading…</div>;
  }

  if (error || !post) {
    return (
      <div className="blog-post-status">
        <p>Couldn't find that article.</p>
        <button className="btn btn-gold" onClick={() => navigate("/blog")}>
          Back to Insights
        </button>
      </div>
    );
  }

  const paragraphs = post.content.split(/\n{2,}/).filter(Boolean);

  return (
    <article className="blog-post-page">
      <div className="blog-post-hero" style={{ backgroundImage: `url(${post.img})` }}>
        <div className="blog-post-hero-overlay" />
        <div className="container">
          <button className="blog-post-back" onClick={() => navigate("/blog")}>
            <FiArrowLeft size={14} /> All Insights
          </button>
          <div className="blog-post-hero-content">
            <span className="blog-post-tag">{post.tag}</span>
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-post-meta">
              {post.avatar && <img src={post.avatar} alt={post.author} className="blog-post-avatar" />}
              <span>{post.author}</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.read}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-post-body">
        {paragraphs.map((para, i) => (
          <p key={i}>{para}</p>
        ))}

        {post.gallery && post.gallery.length > 0 && (
          <div className="blog-post-gallery">
            {post.gallery.map((url, i) => (
              <div key={url + i} className="blog-post-gallery-item">
                <img src={url} alt={`${post.title} — gallery image ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}