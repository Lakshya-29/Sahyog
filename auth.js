/* ============================================================
   Sahyog – auth.js (API-backed version)
   Frontend authentication via backend REST API
   ============================================================ */

// ===================== CONFIGURATION =====================
const API_BASE = window.SAHYOG_API || "http://localhost:5000/api";
const TOKEN_KEY = "sahyog_token";
const USER_KEY = "sahyog_user";

// ===================== TOKEN MANAGEMENT =====================

/** Get the stored auth token */
function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/** Store auth token */
function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

/** Clear auth token and user data */
function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/** Get cached user data */
function getCachedUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch { return null; }
}

/** Cache user data locally */
function cacheUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

// ===================== API HELPERS =====================

/** Make an authenticated API request */
async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    return { ok: response.ok, status: response.status, ...data };
  } catch (err) {
    console.error(`[API] ${endpoint} failed:`, err.message);
    return { ok: false, success: false, message: "Network error. Is the backend running?" };
  }
}

// ===================== AUTH FUNCTIONS =====================

/** Register a new user via API */
async function registerUser(formData) {
  const result = await apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(formData),
  });
  return result;
}

/** Login user via API. Stores token+user on success. */
async function loginUser(identifier, password) {
  const result = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });

  if (result.success && result.token) {
    setToken(result.token);
    cacheUser(result.user);
  }

  return result;
}

/** Get current user from backend (/api/auth/me) */
async function fetchCurrentUser() {
  const result = await apiRequest("/auth/me");

  if (result.success && result.user) {
    cacheUser(result.user);
    return result.user;
  }

  // Token invalid – clear auth
  if (!result.ok) {
    clearAuth();
  }

  return null;
}

/** Check if user has a stored token (optimistic check) */
function isLoggedIn() {
  return !!getToken();
}

/** Get session data (cached user) – compatible with old code */
function getSession() {
  if (!isLoggedIn()) return null;
  return getCachedUser();
}

/** Logout – clear local + backend session */
async function logout() {
  try {
    await apiRequest("/auth/logout", { method: "POST" });
  } catch (e) {
    // Ignore network errors on logout
  }
  clearAuth();
  window.location.href = "login.html";
}

/** Protect page – redirect to login if no token */
function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

/** Guest login – create a local-only guest session (no API call needed) */
function guestLogin() {
  const guestUser = {
    id: "guest",
    fullName: "Guest User",
    email: "guest@sahyog.in",
    mobile: "",
    state: "",
    occupation: "",
    isGuest: true,
  };
  setToken("guest-token");
  cacheUser(guestUser);
  window.location.href = "dashboard.html";
}
