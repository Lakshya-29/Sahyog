/* ============================================================
   Sahyog Backend – routes/scheme.routes.js
   Scheme data and eligibility API routes
   ============================================================ */

const express = require("express");
const router = express.Router();
const { getAllSchemes, getSchemeById, filterSchemes } = require("../controllers/scheme.controller");

// GET /api/schemes – Return all schemes
router.get("/", getAllSchemes);

// GET /api/schemes/:id – Return a single scheme by ID
router.get("/:id", getSchemeById);

// POST /api/schemes/filter – Filter schemes based on eligibility profile
router.post("/filter", filterSchemes);

module.exports = router;
