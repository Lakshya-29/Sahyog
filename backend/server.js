/* ============================================================
   Sahyog Backend – server.js
   Main Express server entry point
   ============================================================ */

const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const schemeRoutes = require("./routes/scheme.routes");
const documentRoutes = require("./routes/document.routes");
const applicationRoutes = require("./routes/application.routes");

const app = express();
const PORT = process.env.PORT || 5000;

// ===================== MIDDLEWARE =====================

// Enable CORS for frontend (running on different port / file://)
app.use(
  cors({
    origin: "*", // Allow all origins in dev. Restrict in production.
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (form submissions)
app.use(express.urlencoded({ extended: true }));

// ===================== STATIC FILES =====================
// Serve the frontend files from the parent directory
app.use(express.static(path.join(__dirname, "..")));

// ===================== API ROUTES =====================
app.use("/api/auth", authRoutes);
app.use("/api/schemes", schemeRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/applications", applicationRoutes);

// ===================== HEALTH CHECK =====================
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Sahyog API is running 🏛️",
    version: "2.0.0",
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        me: "GET /api/auth/me",
        logout: "POST /api/auth/logout",
      },
      schemes: {
        all: "GET /api/schemes",
        byId: "GET /api/schemes/:id",
        filter: "POST /api/schemes/filter",
      },
      documents: {
        list: "GET /api/documents",
        upload: "POST /api/documents",
        delete: "DELETE /api/documents/:id",
        check: "POST /api/documents/check",
      },
      applications: {
        submit: "POST /api/applications",
        list: "GET /api/applications",
        byId: "GET /api/applications/:id",
        status: "PUT /api/applications/:id/status",
        withdraw: "DELETE /api/applications/:id",
      },
    },
  });
});

// ===================== 404 HANDLER =====================
app.use("/api/*", (req, res) => {
  res.status(404).json({ success: false, message: "API endpoint not found." });
});

// ===================== GLOBAL ERROR HANDLER =====================
app.use((err, req, res, next) => {
  console.error("[server] Unhandled error:", err.stack);
  res.status(500).json({ success: false, message: "Internal server error." });
});

// ===================== START SERVER =====================
app.listen(PORT, () => {
  console.log(`
  ╔══════════════════════════════════════════════╗
  ║     🏛️  Sahyog Backend Server             ║
  ║     Running on: http://localhost:${PORT}       ║
  ║     API Base:   http://localhost:${PORT}/api   ║
  ║     Health:     http://localhost:${PORT}/api/health ║
  ╚══════════════════════════════════════════════╝
  `);
});

module.exports = app;
