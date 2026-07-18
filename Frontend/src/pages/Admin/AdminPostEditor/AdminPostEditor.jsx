import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { FiArrowLeft, FiSave, FiUpload, FiX, FiImage } from "react-icons/fi";
import { api } from "../../../services/api";
import { slugify } from "../../../utils/slugify";
import "./AdminPostEditor.css";

const EMPTY_POST = {
  title: "",
  slug: "",
  tag: "",
  author: "",
  avatar: "",
  img: "",
  gallery: [],
  read: "5 min read",
  date: "", // filled in by todayLocalISODate() at submit time for new posts
  updatedAt: "",
  edited: false,
  excerpt: "",
  content: "",
  featured: false,
};

// Formats a slug as the admin types, live — lowercases, turns spaces into
// hyphens, strips anything else invalid, and collapses repeated hyphens.
// Deliberately does NOT trim a trailing hyphen the way the full `slugify`
// util does, so typing "two way" doesn't eat the hyphen the instant the
// space is pressed, before the next word is typed. The full `slugify` still
// runs once on submit as a final safety net (see handleSubmit).
function liveSlugFormat(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-");
}

// Today's date as YYYY-MM-DD, in the browser's LOCAL timezone.
//
// `new Date().toISOString()` is UTC-based — anyone west of Greenwich can
// have it hand back *yesterday's* date late in the evening (e.g. 11pm in
// Lagos is already tomorrow in UTC... and the reverse happens for anyone
// east of Greenwich in the morning). Building the string from
// getFullYear/getMonth/getDate instead uses the browser's own local clock,
// so "today" always means today wherever the admin actually is.
function todayLocalISODate() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Formats a stored "YYYY-MM-DD" string for display without the classic
// `new Date("2026-07-17")` bug — that constructor parses the string as UTC
// midnight, then toLocaleDateString() converts it back to the browser's
// local timezone, which can silently shift the displayed date a day
// backward. Parsing the parts manually and building a local Date instead
// sidesteps that UTC round-trip entirely.
function formatDateLocal(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Single-image upload field with a preview — used for the cover image and
// the author avatar. Uploads immediately on file selection so the admin
// sees the result right away rather than waiting until form submit.
function SingleImageField({ label, value, onChange, required }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const [url] = await api.uploadImages([file]);
      onChange(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = ""; // allow re-selecting the same file later
    }
  };

  return (
    <div className="admin-editor-field">
      <label>{label}{required ? " *" : ""}</label>

      {value ? (
        <div className="img-upload-preview">
          <img src={value} alt="" />
          <button
            type="button"
            className="img-upload-replace"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? "Uploading…" : "Replace"}
          </button>
          <button
            type="button"
            className="img-upload-remove"
            onClick={() => onChange("")}
            aria-label="Remove image"
          >
            <FiX />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="img-upload-dropzone"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? "Uploading…" : (
            <>
              <FiUpload size={18} />
              <span>Click to upload an image</span>
            </>
          )}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleFile}
        hidden
      />
      {error && <span className="img-upload-error">{error}</span>}
    </div>
  );
}

// Multi-image upload — used for an optional gallery attached to the post.
function GalleryField({ value, onChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setError("");
    setUploading(true);
    try {
      const urls = await api.uploadImages(files);
      onChange([...value, ...urls]);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeAt = (index) => {
    onChange(value.filter((_, i) => i !== index));
  };

  return (
    <div className="admin-editor-field">
      <label>Gallery (optional — add as many as you like)</label>

      {value.length > 0 && (
        <div className="gallery-grid">
          {value.map((url, i) => (
            <div key={url + i} className="gallery-thumb">
              <img src={url} alt="" />
              <button
                type="button"
                className="gallery-thumb-remove"
                onClick={() => removeAt(i)}
                aria-label="Remove image"
              >
                <FiX size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className="img-upload-dropzone img-upload-dropzone-small"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
      >
        {uploading ? "Uploading…" : (
          <>
            <FiImage size={16} />
            <span>Add gallery images</span>
          </>
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        onChange={handleFiles}
        hidden
      />
      {error && <span className="img-upload-error">{error}</span>}
    </div>
  );
}

export default function AdminPostEditor({ navigate }) {
  const { slug: editingSlug } = useParams();
  const isEditing = Boolean(editingSlug);

  const [form, setForm] = useState(EMPTY_POST);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;
    api.getPost(editingSlug)
      .then((post) => {
        setForm({ ...EMPTY_POST, ...post, gallery: post.gallery || [] });
        setSlugTouched(true); // don't auto-regenerate an existing post's slug from the title
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [editingSlug, isEditing]);

  const set = (field) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "title" && !slugTouched) {
        next.slug = slugify(value);
      }
      return next;
    });
  };

  const setField = (field) => (value) => setForm((prev) => ({ ...prev, [field]: value }));

  // Auto-hyphenates as the admin types — "two way radio" becomes
  // "two-way-radio" without ever needing to press the hyphen key.
  const handleSlugChange = (e) => {
    setSlugTouched(true);
    setForm((prev) => ({ ...prev, slug: liveSlugFormat(e.target.value) }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.img) {
      setError("Please upload a cover image before publishing.");
      return;
    }

    setSaving(true);
    try {
      if (isEditing) {
        // `date` is intentionally left out — even if it weren't, the
        // server now strips it server-side too, so the original publish
        // date can never change via edit. `updatedAt` only moves forward
        // when the admin explicitly checks "Mark as edited" below —
        // otherwise it's left exactly as it was.
        await api.updatePost(editingSlug, {
          ...form,
          updatedAt: form.edited ? todayLocalISODate() : form.updatedAt,
        });
      } else {
        await api.createPost({
          ...form,
          slug: slugify(form.slug || form.title),
          date: todayLocalISODate(), // the actual local-calendar moment of publishing
        });
      }
      navigate("/admin");
    } catch (err) {
      setError(err.message || "Something went wrong saving this post.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="admin-editor-loading">Loading…</div>;

  return (
    <div className="admin-editor-page">
      <div className="container">
        <button className="admin-editor-back" onClick={() => navigate("/admin")}>
          <FiArrowLeft size={14} /> Back to Dashboard
        </button>

        <h1 className="admin-editor-title">{isEditing ? "Edit Post" : "New Post"}</h1>

        <form className="admin-editor-form" onSubmit={submit}>
          <div className="admin-editor-row">
            <div className="admin-editor-field admin-editor-field-grow">
              <label>Title *</label>
              <input value={form.title} onChange={set("title")} required />
            </div>
          </div>

          <div className="admin-editor-field">
            <label>URL slug *</label>
            <input value={form.slug} onChange={handleSlugChange} required />
            <span className="admin-editor-hint">
              /blog/{form.slug || "your-post-slug"} — type normally, hyphens are added automatically
            </span>
          </div>

          <div className="admin-editor-row">
            <div className="admin-editor-field">
              <label>Category / Tag *</label>
              <input value={form.tag} onChange={set("tag")} placeholder="e.g. CCTV" required />
            </div>
            <div className="admin-editor-field">
              <label>Read time</label>
              <input value={form.read} onChange={set("read")} placeholder="e.g. 6 min read" />
            </div>
            <div className="admin-editor-field">
              <label>Publish date</label>
              <div className="admin-editor-readonly">
                {isEditing ? formatDateLocal(form.date) : "Set automatically when you publish"}
              </div>
            </div>
            {isEditing && form.edited && (
              <div className="admin-editor-field">
                <label>Last edited</label>
                <div className="admin-editor-readonly">{formatDateLocal(form.updatedAt)}</div>
              </div>
            )}
          </div>

          <div className="admin-editor-field">
            <label>Author *</label>
            <input value={form.author} onChange={set("author")} required />
          </div>

          <SingleImageField label="Author avatar" value={form.avatar} onChange={setField("avatar")} />

          <SingleImageField label="Cover image" value={form.img} onChange={setField("img")} required />

          <GalleryField value={form.gallery} onChange={setField("gallery")} />

          <div className="admin-editor-field">
            <label>Excerpt *</label>
            <textarea
              value={form.excerpt}
              onChange={set("excerpt")}
              rows={2}
              placeholder="One or two sentences shown on the blog card"
              required
            />
          </div>

          <div className="admin-editor-field">
            <label>Content *</label>
            <textarea
              value={form.content}
              onChange={set("content")}
              rows={14}
              placeholder="Full article body. Leave a blank line between paragraphs."
              required
            />
          </div>

          {isEditing && (
            <label className="admin-editor-checkbox">
              <input type="checkbox" checked={form.edited} onChange={set("edited")} />
              Mark as edited — shows readers an "Updated {todayLocalISODate()}" note on this post
            </label>
          )}

          {error && <div className="admin-editor-error">{error}</div>}

          <div className="admin-editor-submit-row">
            <button type="button" className="btn btn-outline" onClick={() => navigate("/admin")}>
              Cancel
            </button>
            <button type="submit" className="btn btn-gold" disabled={saving}>
              {saving ? "Saving…" : isEditing ? "Save Changes" : "Publish Post"}
              <span className="btn-arrow"><FiSave size={14} /></span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}