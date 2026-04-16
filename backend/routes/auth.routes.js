/* ============================================================
   Sahyog Backend – routes/auth.routes.js
   Authentication API routes
   ============================================================ */

const express = require("express");
const router = express.Router();
const { register, login, getMe, logoutUser } = require("../controllers/auth.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// POST /api/auth/register – Create a new user
router.post("/register", register);

// POST /api/auth/login – Authenticate user and return token
router.post("/login", login);

// GET /api/auth/me – Get current logged-in user (protected)
router.get("/me", authMiddleware, getMe);

// POST /api/auth/logout – Invalidate session (protected)
router.post("/logout", authMiddleware, logoutUser);

module.exports = router;
