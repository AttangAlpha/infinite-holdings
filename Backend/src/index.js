import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import postsRoutes from "./routes/posts.js";
import uploadsRoutes from "./routes/uploads.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

// Serves uploaded images at e.g. http://localhost:4000/uploads/169...-a1b2c3.jpg
// (reachable through the frontend's own domain too, via the /api-style proxy
// covering everything under /uploads the same way it covers /api — see the
// proxy setup notes in the frontend README/instructions.)
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/uploads", uploadsRoutes);

// Centralized error handler as a safety net for anything that throws
// synchronously inside a route we didn't explicitly try/catch.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`Blog API listening on http://localhost:${PORT}`);
  console.log(`Accepting requests from ${ORIGIN}`);
});
