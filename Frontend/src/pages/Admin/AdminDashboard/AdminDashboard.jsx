import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiLogOut, FiStar, FiExternalLink } from "react-icons/fi";
import { useAuth } from "../../../context/AuthContext";
import { useBlogPosts } from "../../../hooks/useBlogPosts";
import "./AdminDashboard.css";

export default function AdminDashboard({ navigate }) {
  const { username, logout } = useAuth();
  const { posts, loading, error, removePost, editPost } = useBlogPosts();
  const [deletingSlug, setDeletingSlug] = useState(null);
  const [togglingSlug, setTogglingSlug] = useState(null);

  const handleDelete = async (slug, title) => {
    if (!window.confirm(`Delete "${title}"? This can't be undone.`)) return;
    setDeletingSlug(slug);
    try {
      await removePost(slug);
    } catch (e) {
      alert(e.message);
    } finally {
      setDeletingSlug(null);
    }
  };

  const handleToggleFeatured = async (slug, currentlyFeatured) => {
    setTogglingSlug(slug);
    try {
      await editPost(slug, { featured: !currentlyFeatured });
    } catch (e) {
      alert(e.message);
    } finally {
      setTogglingSlug(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="admin-dashboard-head">
          <div>
            <div className="pill" style={{ display: "inline-flex" }}>
              <span className="pill-dot" /> Signed in as {username}
            </div>
            <h1 className="admin-dashboard-title">Blog posts</h1>
          </div>
          <div className="admin-dashboard-actions">
            <button className="btn btn-outline" onClick={handleLogout}>
              Log Out <FiLogOut size={14} />
            </button>
            <button className="btn btn-gold" onClick={() => navigate("/admin/posts/new")}>
              New Post <FiPlus size={14} />
            </button>
          </div>
        </div>

        {loading && <p className="admin-dashboard-msg">Loading posts…</p>}
        {error && <p className="admin-dashboard-msg admin-dashboard-error">{error}</p>}

        {!loading && !error && (
          <div className="admin-post-table">
            {posts.map((p) => (
              <div key={p.slug} className="admin-post-row">
                <img src={p.img} alt="" className="admin-post-thumb" />
                <div className="admin-post-info">
                  <span className="admin-post-title">{p.title}</span>
                  <div className="admin-post-meta">
                    <span>{p.tag}</span>
                    <span>·</span>
                    <span>Published {p.date}</span>
                    {p.edited && (
                      <>
                        <span>·</span>
                        <span>Edited {p.updatedAt}</span>
                      </>
                    )}
                    <span>·</span>
                    <span>{p.author}</span>
                  </div>
                </div>
                <div className="admin-post-row-actions">
                  <button
                    className={`admin-post-icon-btn admin-post-star-btn ${p.featured ? "is-featured" : ""}`}
                    title={p.featured ? "Featured — click to unfeature" : "Click to feature this post"}
                    onClick={() => handleToggleFeatured(p.slug, p.featured)}
                    disabled={togglingSlug === p.slug}
                  >
                    <FiStar size={15} />
                  </button>
                  <a
                    href={`/blog/${p.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="admin-post-icon-btn"
                    title="View live"
                  >
                    <FiExternalLink size={15} />
                  </a>
                  <button
                    className="admin-post-icon-btn"
                    title="Edit"
                    onClick={() => navigate(`/admin/posts/${p.slug}/edit`)}
                  >
                    <FiEdit2 size={15} />
                  </button>
                  <button
                    className="admin-post-icon-btn admin-post-icon-btn-danger"
                    title="Delete"
                    onClick={() => handleDelete(p.slug, p.title)}
                    disabled={deletingSlug === p.slug}
                  >
                    <FiTrash2 size={15} />
                  </button>
                </div>
              </div>
            ))}

            {posts.length === 0 && (
              <p className="admin-dashboard-msg">No posts yet — create your first one.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}