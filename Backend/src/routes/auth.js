import { Router } from "express";
import bcrypt from "bcryptjs";
import { requireAuth, setSessionCookie, clearSessionCookie, signSessionToken } from "../middleware/auth.js";

const router = Router();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

if (!ADMIN_USERNAME || !ADMIN_PASSWORD_HASH) {
  throw new Error(
    "ADMIN_USERNAME / ADMIN_PASSWORD_HASH are not set. Copy .env.example to .env, then run " +
    "`npm run hash-password -- \"yourPassword\"` to generate a hash for ADMIN_PASSWORD_HASH."
  );
}

// Very small in-memory rate limit: 5 failed attempts per IP per 15 minutes.
// Resets on server restart — fine for a single-admin blog; swap for a real
// rate limiter (e.g. Redis-backed) if this ever needs to be hardened further.
const failedAttempts = new Map();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function isRateLimited(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry) return false;
  if (Date.now() - entry.first > WINDOW_MS) {
    failedAttempts.delete(ip);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailure(ip) {
  const entry = failedAttempts.get(ip);
  if (!entry || Date.now() - entry.first > WINDOW_MS) {
    failedAttempts.set(ip, { count: 1, first: Date.now() });
  } else {
    entry.count += 1;
  }
}

function clearFailures(ip) {
  failedAttempts.delete(ip);
}

router.post("/login", async (req, res) => {
  const { username, password } = req.body || {};
  const ip = req.ip;

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many failed attempts. Try again in 15 minutes." });
  }

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  // Compare username in constant time isn't critical here since it's not
  // the secret — the password hash comparison below is the part that
  // matters and bcrypt.compare is already timing-safe for that.
  const validUsername = username === ADMIN_USERNAME;
  const validPassword = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);

  if (!validUsername || !validPassword) {
    recordFailure(ip);
    return res.status(401).json({ error: "Invalid username or password." });
  }

  clearFailures(ip);
  const token = signSessionToken({ username });
  setSessionCookie(res, token);
  res.json({ username });
});

router.post("/logout", (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ username: req.admin.username });
});

export default router;
