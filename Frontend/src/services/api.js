// Requests go to a relative /api path, not an absolute URL. This is
// intentional: in dev, vite.config.js proxies /api → the local backend;
// in production, vercel.json rewrites /api → the deployed backend. Either
// way the browser sees the API as the *same origin* as the site itself,
// which means the session cookie works with no CORS configuration and no
// cross-site cookie restrictions to fight with.
async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    credentials: "include", // send/receive the httpOnly session cookie
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const body = isJson ? await res.json() : null;

  if (!res.ok) {
    throw new Error(body?.error || `Request failed (${res.status})`);
  }
  return body;
}

export const api = {
  // Auth
  login: (username, password) =>
    request("/auth/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),

  // Posts
  getPosts: () => request("/posts"),
  getPost: (slug) => request(`/posts/${slug}`),
  createPost: (post) => request("/posts", { method: "POST", body: JSON.stringify(post) }),
  updatePost: (slug, updates) =>
    request(`/posts/${slug}`, { method: "PUT", body: JSON.stringify(updates) }),
  deletePost: (slug) => request(`/posts/${slug}`, { method: "DELETE" }),
  resetPosts: () => request("/posts/reset-to-defaults", { method: "POST" }),

  // Uploads — takes a FileList or array of File objects, returns { urls: [...] }
  uploadImages: async (files) => {
    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("files", file));

    const res = await fetch("/api/uploads", {
      method: "POST",
      credentials: "include",
      body: formData, // no Content-Type header — the browser sets the
                       // multipart boundary itself; setting it manually
                       // breaks the upload
    });

    const isJson = res.headers.get("content-type")?.includes("application/json");
    const body = isJson ? await res.json() : null;

    if (!res.ok) {
      throw new Error(body?.error || `Upload failed (${res.status})`);
    }
    return body.urls;
  },
};