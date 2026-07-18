import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  resetToSeed,
} from "../db.js";

const router = Router();

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function validatePostBody(body, { requireAll } = { requireAll: true }) {
  const required = ["title", "excerpt", "content", "tag", "author", "img"];
  if (requireAll) {
    for (const field of required) {
      if (!body[field] || !String(body[field]).trim()) {
        return `"${field}" is required.`;
      }
    }
  }
  return null;
}

// ---- Public ----

router.get("/", (req, res) => {
  res.json(getAllPosts());
});

router.get("/:slug", (req, res) => {
  const post = getPostBySlug(req.params.slug);
  if (!post) return res.status(404).json({ error: "Post not found." });
  res.json(post);
});

// ---- Admin only ----

router.post("/", requireAuth, (req, res) => {
  const error = validatePostBody(req.body);
  if (error) return res.status(400).json({ error });

  const title = req.body.title.trim();
  const slug = req.body.slug?.trim() ? slugify(req.body.slug) : slugify(title);

  const post = {
    slug,
    title,
    excerpt: req.body.excerpt.trim(),
    content: req.body.content.trim(),
    tag: req.body.tag.trim(),
    author: req.body.author.trim(),
    avatar: req.body.avatar?.trim() || "",
    img: req.body.img.trim(),
    gallery: Array.isArray(req.body.gallery) ? req.body.gallery : [],
    read: req.body.read?.trim() || "5 min read",
    date: req.body.date || new Date().toISOString().slice(0, 10),
    updatedAt: req.body.date || new Date().toISOString().slice(0, 10), // same as date until first edit
    edited: false,
    featured: Boolean(req.body.featured),
  };

  try {
    createPost(post);
    res.status(201).json(post);
  } catch (e) {
    res.status(409).json({ error: e.message });
  }
});

router.put("/:slug", requireAuth, (req, res) => {
  const error = validatePostBody(req.body, { requireAll: false });
  if (error) return res.status(400).json({ error });

  const updates = { ...req.body };
  if (updates.slug) updates.slug = slugify(updates.slug);
  if (updates.title) updates.title = updates.title.trim();
  if (updates.excerpt) updates.excerpt = updates.excerpt.trim();
  if (updates.content) updates.content = updates.content.trim();
  if (typeof updates.featured !== "undefined") updates.featured = Boolean(updates.featured);

  // The original publish date is immutable once a post exists — enforced
  // here, not just by frontend convention, so it can never change via edit
  // regardless of what the request body contains.
  delete updates.date;

  if (typeof updates.edited !== "undefined") updates.edited = Boolean(updates.edited);

  try {
    const updated = updatePost(req.params.slug, updates);
    res.json(updated);
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

router.delete("/:slug", requireAuth, (req, res) => {
  try {
    deletePost(req.params.slug);
    res.json({ ok: true });
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

router.post("/reset-to-defaults", requireAuth, (req, res) => {
  res.json(resetToSeed());
});

export default router;