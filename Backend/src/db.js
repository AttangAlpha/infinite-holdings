import { existsSync, readFileSync, writeFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";
import { SEED_POSTS } from "./data/seedPosts.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, "data", "posts.json");

function ensureDbFile() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, JSON.stringify(SEED_POSTS, null, 2));
  }
}

export function readPosts() {
  ensureDbFile();
  const raw = readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}

export function writePosts(posts) {
  writeFileSync(DB_FILE, JSON.stringify(posts, null, 2));
}

export function getAllPosts() {
  return readPosts().sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostBySlug(slug) {
  return readPosts().find((p) => p.slug === slug) || null;
}

export function createPost(post) {
  const posts = readPosts();
  if (posts.some((p) => p.slug === post.slug)) {
    throw new Error("A post with this slug already exists.");
  }
  // Only one post can be featured at a time — if this one is featured,
  // unfeature everything else in the same write.
  const rest = post.featured ? posts.map((p) => ({ ...p, featured: false })) : posts;
  const next = [post, ...rest];
  writePosts(next);
  return post;
}

export function updatePost(slug, updates) {
  const posts = readPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) throw new Error("Post not found.");

  // If the slug itself is being changed, make sure the new one is free.
  if (updates.slug && updates.slug !== slug && posts.some((p) => p.slug === updates.slug)) {
    throw new Error("A post with the new slug already exists.");
  }

  const updated = { ...posts[index], ...updates };

  // Only one post can be featured at a time. If this update features this
  // post, every other post is unfeatured in the same write — enforced here
  // so it holds regardless of which route or client triggered the change.
  const next = updated.featured
    ? posts.map((p, i) => (i === index ? updated : { ...p, featured: false }))
    : posts.map((p, i) => (i === index ? updated : p));

  writePosts(next);
  return updated;
}

export function deletePost(slug) {
  const posts = readPosts();
  const next = posts.filter((p) => p.slug !== slug);
  if (next.length === posts.length) throw new Error("Post not found.");
  writePosts(next);
}

export function resetToSeed() {
  writePosts(SEED_POSTS);
  return SEED_POSTS;
}