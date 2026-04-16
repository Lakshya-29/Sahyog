/* ============================================================
   Sahyog Backend – controllers/auth.controller.js
   Registration, Login, and Session management
   ============================================================ */

const crypto = require("crypto");
const { readJSON, writeJSON } = require("../utils/fileHandler");

/**
 * Generate a unique ID
 */
function generateId() {
  return "u_" + Date.now().toString(36) + "_" + crypto.randomBytes(4).toString("hex");
}

/**
 * Generate a secure random token for sessions
 */
function generateToken() {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Simple password hashing using SHA-256 + salt.
 * (For production, use bcrypt – this is a demo-safe alternative without extra deps.)
 */
function hashPassword(password, salt) {
  if (!salt) salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.createHash("sha256").update(password + salt).digest("hex");
  return { hash, salt };
}

/**
 * Verify password against stored hash and salt.
 */
function verifyPassword(password, storedHash, salt) {
  const { hash } = hashPassword(password, salt);
  return hash === storedHash;
}

// ===================== REGISTER =====================
async function register(req, res) {
  try {
    const { fullName, mobile, email, password, confirmPassword, state, occupation } = req.body;

    // --- Validation ---
    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({ success: false, message: "Full name must be at least 2 characters." });
    }
    if (!mobile || !/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({ success: false, message: "Enter a valid 10-digit Indian mobile number." });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Enter a valid email address." });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: "Password must be at least 6 characters." });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: "Passwords do not match." });
    }
    if (!state) {
      return res.status(400).json({ success: false, message: "Please select a state." });
    }
    if (!occupation) {
      return res.status(400).json({ success: false, message: "Please select an occupation." });
    }

    // --- Check duplicates ---
    const users = readJSON("users.json", []);
    const emailLower = email.toLowerCase().trim();

    if (users.find((u) => u.email === emailLower)) {
      return res.status(409).json({ success: false, message: "An account with this email already exists." });
    }
    if (users.find((u) => u.mobile === mobile)) {
      return res.status(409).json({ success: false, message: "An account with this mobile number already exists." });
    }

    // --- Hash password ---
    const { hash, salt } = hashPassword(password);

    // --- Create user ---
    const newUser = {
      id: generateId(),
      fullName: fullName.trim(),
      mobile,
      email: emailLower,
      password: hash,
      salt,
      state,
      occupation,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeJSON("users.json", users);

    console.log(`[auth] New user registered: ${newUser.email}`);

    res.status(201).json({
      success: true,
      message: "Registration successful! Please login.",
    });
  } catch (err) {
    console.error("[auth.register] Error:", err.message);
    res.status(500).json({ success: false, message: "Server error during registration." });
  }
}

// ===================== LOGIN =====================
async function login(req, res) {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ success: false, message: "Please fill in all fields." });
    }

    const users = readJSON("users.json", []);
    const id = identifier.toLowerCase().trim();

    // Find user by email, mobile, or name
    const user = users.find(
      (u) => u.email === id || u.mobile === id || u.fullName.toLowerCase() === id
    );

    if (!user) {
      return res.status(401).json({ success: false, message: "No account found with these credentials." });
    }

    // Verify password
    if (!verifyPassword(password, user.password, user.salt)) {
      return res.status(401).json({ success: false, message: "Incorrect password." });
    }

    // --- Generate session token ---
    const token = generateToken();

    const sessions = readJSON("sessions.json", []);

    // Remove any existing sessions for this user (single active session)
    const cleanedSessions = sessions.filter((s) => s.userId !== user.id);

    cleanedSessions.push({
      token,
      userId: user.id,
      loginTime: new Date().toISOString(),
    });

    writeJSON("sessions.json", cleanedSessions);

    console.log(`[auth] User logged in: ${user.email}`);

    // Return user info (exclude password + salt)
    const { password: _, salt: __, ...safeUser } = user;

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: safeUser,
    });
  } catch (err) {
    console.error("[auth.login] Error:", err.message);
    res.status(500).json({ success: false, message: "Server error during login." });
  }
}

// ===================== GET CURRENT USER =====================
async function getMe(req, res) {
  // req.user is set by authMiddleware
  res.json({
    success: true,
    user: req.user,
  });
}

// ===================== LOGOUT =====================
async function logoutUser(req, res) {
  try {
    const token = req.token;
    const sessions = readJSON("sessions.json", []);
    const updated = sessions.filter((s) => s.token !== token);
    writeJSON("sessions.json", updated);

    res.json({ success: true, message: "Logged out successfully." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error during logout." });
  }
}

module.exports = { register, login, getMe, logoutUser };
