/* ============================================================
   Sahyog Backend – routes/document.routes.js
   ============================================================ */
const express = require("express");
const router = express.Router();
const { listDocuments, uploadDocument, deleteDocument, checkReadiness } = require("../controllers/document.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

// All document routes require authentication
router.use(authMiddleware);

router.get("/", listDocuments);            // GET  /api/documents
router.post("/", uploadDocument);          // POST /api/documents
router.delete("/:id", deleteDocument);     // DELETE /api/documents/:id
router.post("/check", checkReadiness);     // POST /api/documents/check

module.exports = router;
