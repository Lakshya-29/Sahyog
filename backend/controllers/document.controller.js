/* ============================================================
   Sahyog Backend – controllers/document.controller.js
   Beneficiary document upload & management
   ============================================================ */

const crypto = require("crypto");
const { readJSON, writeJSON } = require("../utils/fileHandler");

// Standard document types supported
const DOCUMENT_TYPES = [
  "Aadhaar Card","PAN Card","Income Certificate","Caste Certificate",
  "Residence Proof","Bank Passbook","Passport Photo","Disability Certificate",
  "Student ID","Land Ownership Record","Birth Certificate","Ration Card",
  "Domicile Certificate","Mobile Number Proof","College Admission Letter",
  "Ex-Serviceman Certificate","Sowing Certificate","Vending Certificate",
  "MCP Card","Business Plan"
];

function genDocId() {
  return "doc_" + Date.now().toString(36) + "_" + crypto.randomBytes(3).toString("hex");
}

// GET /api/documents – list current user's documents
async function listDocuments(req, res) {
  try {
    const docs = readJSON("documents.json", []);
    const userDocs = docs.filter(d => d.userId === req.user.id);
    res.json({ success: true, count: userDocs.length, data: userDocs, documentTypes: DOCUMENT_TYPES });
  } catch (err) {
    console.error("[doc.list]", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch documents." });
  }
}

// POST /api/documents – upload (register) a document
async function uploadDocument(req, res) {
  try {
    const { documentType, fileName } = req.body;
    if (!documentType) return res.status(400).json({ success: false, message: "Document type is required." });

    const docs = readJSON("documents.json", []);

    // Check if user already has this document type
    const existing = docs.find(d => d.userId === req.user.id && d.documentType === documentType);
    if (existing) {
      // Replace: update the existing record
      existing.fileName = fileName || documentType + ".pdf";
      existing.uploadedAt = new Date().toISOString();
      existing.status = "uploaded";
      writeJSON("documents.json", docs);
      return res.json({ success: true, message: `${documentType} updated successfully.`, data: existing });
    }

    const newDoc = {
      id: genDocId(),
      userId: req.user.id,
      documentType,
      fileName: fileName || documentType.toLowerCase().replace(/\s+/g, "_") + ".pdf",
      uploadedAt: new Date().toISOString(),
      status: "uploaded"
    };

    docs.push(newDoc);
    writeJSON("documents.json", docs);
    res.status(201).json({ success: true, message: `${documentType} uploaded successfully.`, data: newDoc });
  } catch (err) {
    console.error("[doc.upload]", err.message);
    res.status(500).json({ success: false, message: "Failed to upload document." });
  }
}

// DELETE /api/documents/:id – remove a document
async function deleteDocument(req, res) {
  try {
    const { id } = req.params;
    const docs = readJSON("documents.json", []);
    const idx = docs.findIndex(d => d.id === id && d.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ success: false, message: "Document not found." });

    const removed = docs.splice(idx, 1)[0];
    writeJSON("documents.json", docs);
    res.json({ success: true, message: `${removed.documentType} deleted.` });
  } catch (err) {
    console.error("[doc.delete]", err.message);
    res.status(500).json({ success: false, message: "Failed to delete document." });
  }
}

// POST /api/documents/check – check readiness for a scheme
async function checkReadiness(req, res) {
  try {
    const { schemeId } = req.body;
    const schemes = readJSON("schemes.json", []);
    const scheme = schemes.find(s => s.id === parseInt(schemeId));
    if (!scheme) return res.status(404).json({ success: false, message: "Scheme not found." });

    const docs = readJSON("documents.json", []);
    const userDocs = docs.filter(d => d.userId === req.user.id);
    const userDocTypes = userDocs.map(d => d.documentType);

    const required = scheme.requiredDocuments || [];
    const checklist = required.map(docName => ({
      document: docName,
      uploaded: userDocTypes.includes(docName),
      uploadedAt: userDocs.find(d => d.documentType === docName)?.uploadedAt || null
    }));

    const uploaded = checklist.filter(c => c.uploaded).length;
    const total = checklist.length;
    const readinessPercent = total > 0 ? Math.round((uploaded / total) * 100) : 0;
    const ready = uploaded === total;

    res.json({
      success: true,
      schemeId: scheme.id,
      schemeName: scheme.name,
      readinessPercent,
      uploaded,
      total,
      ready,
      message: ready ? "You are ready to apply! All documents are available." : `${total - uploaded} required document(s) still missing.`,
      checklist
    });
  } catch (err) {
    console.error("[doc.check]", err.message);
    res.status(500).json({ success: false, message: "Failed to check readiness." });
  }
}

module.exports = { listDocuments, uploadDocument, deleteDocument, checkReadiness, DOCUMENT_TYPES };
