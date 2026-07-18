# Blog API — Infinite Holdings

A small Express API providing:
- Public endpoints to list/read blog posts
- A password-gated admin session (JWT in an httpOnly cookie — not readable by JS, not stored in localStorage)
- Protected endpoints to create/update/delete posts

Posts are stored in `src/data/posts.json`, a plain JSON file that's created automatically (seeded from `src/data/seedPosts.js`) the first time the server runs. This is intentionally simple — no database server to stand up. If you outgrow it later, swapping `src/db.js` for a real database (Postgres, SQLite, etc.) is a contained change; nothing else needs to know the difference.

## Setup

```bash
cd server
npm install
cp .env.example .env
```

Generate a random session secret:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
Paste the output into `.env` as `JWT_SECRET`.

Generate your admin password hash (replace with your real password):
```bash
npm run hash-password -- "yourRealPassword"
```
Paste the printed hash into `.env` as `ADMIN_PASSWORD_HASH`. Set `ADMIN_USERNAME` to whatever you want to log in with. **Never put the plaintext password itself anywhere in `.env` or in git** — only the hash.

Set `CLIENT_ORIGIN` to wherever your React app runs (`http://localhost:5173` for local Vite dev; your real domain in production).

## Run

```bash
npm run dev     # auto-restarts on file changes
# or
npm start       # plain node
```

Server runs on `http://localhost:4000` by default (`PORT` in `.env`).

## Deploying

This is a plain Node/Express app — it runs on any Node host (Railway, Render, Fly.io, a VPS, etc.). Whatever you pick:
- Set the same env vars from `.env` in that host's environment settings (never commit `.env`).
- Set `NODE_ENV=production` so session cookies get the `secure` flag (HTTPS-only).
- Set `CLIENT_ORIGIN` to your real frontend domain (kept as a fallback for direct requests — see below).
- The `src/data/posts.json` file needs to live on **persistent** disk — some hosts (e.g. certain serverless platforms) wipe the filesystem between deploys/requests, which would silently reset your posts. Railway/Render/a VPS with a persistent volume are fine; a stateless serverless function is not, without attaching real storage.

### Same-origin setup (recommended — this is what's already wired up)

The frontend never talks to this API directly by absolute URL. Instead:
- **Dev:** `vite.config.js` proxies `/api/*` on the Vite dev server through to this backend.
- **Production:** `vercel.json` at the frontend's root rewrites `/api/*` to wherever this backend is actually deployed.

Either way, the browser only ever sees requests going to the *frontend's own domain* — it never knows the API lives somewhere else. That means:
- No CORS configuration is actually exercised in normal use (the `cors` middleware here is just a safety net for anyone hitting the API directly, e.g. via Postman).
- The session cookie is set on the frontend's domain, so `sameSite: "lax"` works perfectly — there's no cross-site cookie problem, because as far as the browser is concerned, there's no cross-site request happening.

If you ever bypass the proxy and point the frontend straight at the API's own domain (skip `vercel.json`), you're back to a genuine cross-origin setup, and the cookie would need `sameSite: "none"` + `secure: true`, with `CLIENT_ORIGIN` matching the frontend's real domain exactly. The proxy approach avoids needing any of that.

## API reference

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | none | Health check |
| GET | `/api/posts` | none | List all posts |
| GET | `/api/posts/:slug` | none | Get one post |
| POST | `/api/auth/login` | none | `{ username, password }` → sets session cookie |
| POST | `/api/auth/logout` | none | Clears session cookie |
| GET | `/api/auth/me` | session | Confirms current logged-in admin |
| POST | `/api/posts` | session | Create a post |
| PUT | `/api/posts/:slug` | session | Update a post (partial updates ok) |
| DELETE | `/api/posts/:slug` | session | Delete a post |
| POST | `/api/posts/reset-to-defaults` | session | Wipes back to the 7 seed posts |

All requests from the frontend need `credentials: "include"` (or `fetch(url, { credentials: "include" })`) so the session cookie is actually sent — this is already handled in the frontend's `services/api.js`.
