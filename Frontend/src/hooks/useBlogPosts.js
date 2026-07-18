import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";

// ---------------------------------------------------------------------------
// useBlogPosts — posts now live on the server (server/src/data/posts.json),
// so every visitor sees the same content regardless of device or browser.
// This hook just fetches on mount and exposes CRUD helpers that call the
// API and keep local state in sync afterwards.
// ---------------------------------------------------------------------------
export function useBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(() => {
    setLoading(true);
    return api.getPosts()
      .then(setPosts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addPost = useCallback(async (post) => {
    const created = await api.createPost(post);
    setPosts((prev) => [created, ...prev]);
    return created;
  }, []);

  const editPost = useCallback(async (slug, updates) => {
    const updated = await api.updatePost(slug, updates);
    setPosts((prev) =>
      prev.map((p) => {
        if (p.slug === slug) return updated;
        // The backend enforces "only one post can be featured at a time" —
        // if this update just featured a post, mirror that here too so any
        // previously-featured post's star updates immediately instead of
        // staying stale (gold) until the next full refetch.
        if (updated.featured && p.featured) return { ...p, featured: false };
        return p;
      })
    );
    return updated;
  }, []);

  const removePost = useCallback(async (slug) => {
    await api.deletePost(slug);
    setPosts((prev) => prev.filter((p) => p.slug !== slug));
  }, []);

  const sorted = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));
  const featured = sorted.find((p) => p.featured) || sorted[0] || null;
  const rest = sorted.filter((p) => p.slug !== featured?.slug);

  return { posts: sorted, featured, rest, loading, error, addPost, editPost, removePost, refresh };
}