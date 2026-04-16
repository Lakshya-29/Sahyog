/* ============================================================
   Sahyog Backend – middleware/auth.middleware.js
   Token-based authentication middleware
   ============================================================ */

const { readJSON } = require("../utils/fileHandler");

/**
 * Auth middleware – verifies the Bearer token from the Authorization header.
 * Attaches `req.user` if valid, otherwise returns 401.
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, message: "Access denied. Invalid token format." });
  }

  try {
    // Look up the token in sessions.json
    const sessions = readJSON("sessions.json", []);
    const session = sessions.find((s) => s.token === token);

    if (!session) {
      return res.status(401).json({ success: false, message: "Invalid or expired token." });
    }

    // Check expiry (24 hours)
    const loginTime = new Date(session.loginTime).getTime();
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    if (now - loginTime > twentyFourHours) {
      // Remove expired session
      const updated = sessions.filter((s) => s.token !== token);
      const { writeJSON } = require("../utils/fileHandler");
      writeJSON("sessions.json", updated);
      return res.status(401).json({ success: false, message: "Session expired. Please login again." });
    }

    // Look up the user
    const users = readJSON("users.json", []);
    const user = users.find((u) => u.id === session.userId);

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found." });
    }

    // Attach user to request (exclude password)
    const { password, ...safeUser } = user;
    req.user = safeUser;
    req.token = token;

    next();
  } catch (err) {
    console.error("[authMiddleware] Error:", err.message);
    return res.status(500).json({ success: false, message: "Server error during authentication." });
  }
}

/**
 * Optional auth – does not block if no token, but attaches user if present.
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    req.user = null;
    return next();
  }

  const token = authHeader.split(" ")[1];
  const sessions = readJSON("sessions.json", []);
  const session = sessions.find((s) => s.token === token);

  if (session) {
    const users = readJSON("users.json", []);
    const user = users.find((u) => u.id === session.userId);
    if (user) {
      const { password, ...safeUser } = user;
      req.user = safeUser;
      req.token = token;
    }
  }

  next();
}

module.exports = { authMiddleware, optionalAuth };
