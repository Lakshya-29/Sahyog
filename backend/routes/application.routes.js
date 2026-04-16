/* ============================================================
   Sahyog Backend – routes/application.routes.js
   ============================================================ */
const express = require("express");
const router = express.Router();
const { submitApplication, listApplications, getApplication, updateStatus, withdrawApplication } = require("../controllers/application.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// All application routes require authentication
router.use(authMiddleware);

router.post("/", submitApplication);              // POST   /api/applications
router.get("/", listApplications);                // GET    /api/applications
router.get("/:id", getApplication);               // GET    /api/applications/:id
router.put("/:id/status", updateStatus);          // PUT    /api/applications/:id/status
router.delete("/:id", withdrawApplication);       // DELETE /api/applications/:id

module.exports = router;
