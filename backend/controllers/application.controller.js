/* ============================================================
   Sahyog Backend – controllers/application.controller.js
   Scheme application submit, track, and manage
   ============================================================ */

const crypto = require("crypto");
const { readJSON, writeJSON } = require("../utils/fileHandler");

function genAppId() {
  return "APP-" + Date.now().toString(36).toUpperCase() + "-" + crypto.randomBytes(2).toString("hex").toUpperCase();
}

// POST /api/applications – submit a new application
async function submitApplication(req, res) {
  try {
    const { schemeId, fullName, mobile, email, address, state, category, bankAccount, declaration } = req.body;

    if (!schemeId) return res.status(400).json({ success: false, message: "Scheme ID is required." });
    if (!fullName || !mobile || !email || !state || !category) {
      return res.status(400).json({ success: false, message: "Please fill all required fields." });
    }
    if (!declaration) {
      return res.status(400).json({ success: false, message: "You must accept the declaration to proceed." });
    }

    // Fetch scheme info
    const schemes = readJSON("schemes.json", []);
    const scheme = schemes.find(s => s.id === parseInt(schemeId));
    if (!scheme) return res.status(404).json({ success: false, message: "Scheme not found." });

    // Check document readiness
    const docs = readJSON("documents.json", []);
    const userDocs = docs.filter(d => d.userId === req.user.id);
    const userDocTypes = userDocs.map(d => d.documentType);
    const required = scheme.requiredDocuments || [];
    const attached = required.filter(r => userDocTypes.includes(r));
    const missing = required.filter(r => !userDocTypes.includes(r));
    const readinessScore = required.length > 0 ? Math.round((attached.length / required.length) * 100) : 100;

    // Check for duplicate application
    const apps = readJSON("applications.json", []);
    const existingApp = apps.find(a => a.userId === req.user.id && a.schemeId === parseInt(schemeId) && a.status !== "rejected" && a.status !== "draft");
    if (existingApp) {
      return res.status(409).json({ success: false, message: "You have already applied for this scheme.", applicationId: existingApp.id });
    }

    const newApp = {
      id: genAppId(),
      userId: req.user.id,
      schemeId: parseInt(schemeId),
      schemeName: scheme.name,
      schemeIcon: scheme.icon,
      schemeCategory: scheme.category,
      applicant: { fullName, mobile, email, address, state, category, bankAccount: bankAccount || "" },
      attachedDocuments: attached,
      missingDocuments: missing,
      readinessScore,
      status: missing.length > 0 ? "documents_pending" : "submitted",
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notes: missing.length > 0 ? `${missing.length} document(s) pending upload.` : "Application submitted successfully."
    };

    apps.push(newApp);
    writeJSON("applications.json", apps);

    console.log(`[app] Application ${newApp.id} created for scheme: ${scheme.name}`);

    res.status(201).json({
      success: true,
      message: missing.length > 0
        ? `Application saved with ${missing.length} missing document(s). Upload them to complete.`
        : "Application submitted successfully! Track it in My Applications.",
      data: newApp
    });
  } catch (err) {
    console.error("[app.submit]", err.message);
    res.status(500).json({ success: false, message: "Failed to submit application." });
  }
}

// GET /api/applications – list current user's applications
async function listApplications(req, res) {
  try {
    const apps = readJSON("applications.json", []);
    const userApps = apps.filter(a => a.userId === req.user.id);
    userApps.sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));
    res.json({ success: true, count: userApps.length, data: userApps });
  } catch (err) {
    console.error("[app.list]", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch applications." });
  }
}

// GET /api/applications/:id – get single application
async function getApplication(req, res) {
  try {
    const apps = readJSON("applications.json", []);
    const app = apps.find(a => a.id === req.params.id && a.userId === req.user.id);
    if (!app) return res.status(404).json({ success: false, message: "Application not found." });
    res.json({ success: true, data: app });
  } catch (err) {
    console.error("[app.get]", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch application." });
  }
}

// PUT /api/applications/:id/status – update application status (simulate stage changes)
async function updateStatus(req, res) {
  try {
    const { status } = req.body;
    const validStatuses = ["draft", "submitted", "under_review", "approved", "rejected", "documents_pending"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status." });
    }

    const apps = readJSON("applications.json", []);
    const app = apps.find(a => a.id === req.params.id && a.userId === req.user.id);
    if (!app) return res.status(404).json({ success: false, message: "Application not found." });

    app.status = status;
    app.updatedAt = new Date().toISOString();
    writeJSON("applications.json", apps);

    res.json({ success: true, message: `Status updated to ${status}.`, data: app });
  } catch (err) {
    console.error("[app.updateStatus]", err.message);
    res.status(500).json({ success: false, message: "Failed to update status." });
  }
}

// DELETE /api/applications/:id – withdraw an application
async function withdrawApplication(req, res) {
  try {
    const apps = readJSON("applications.json", []);
    const idx = apps.findIndex(a => a.id === req.params.id && a.userId === req.user.id);
    if (idx === -1) return res.status(404).json({ success: false, message: "Application not found." });
    const removed = apps.splice(idx, 1)[0];
    writeJSON("applications.json", apps);
    res.json({ success: true, message: `Application for ${removed.schemeName} withdrawn.` });
  } catch (err) {
    console.error("[app.withdraw]", err.message);
    res.status(500).json({ success: false, message: "Failed to withdraw application." });
  }
}

module.exports = { submitApplication, listApplications, getApplication, updateStatus, withdrawApplication };
