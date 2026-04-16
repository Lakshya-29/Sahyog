/* ============================================================
   Sahyog Backend – utils/fileHandler.js
   Safe JSON file read/write operations using Node fs
   ============================================================ */

const fs = require("fs");
const path = require("path");

/**
 * Read a JSON file and return the parsed data.
 * Returns fallback value if file does not exist or is empty.
 * @param {string} filename – path relative to backend/data/
 * @param {*} fallback – default value if file is missing
 */
function readJSON(filename, fallback = []) {
  const filePath = path.join(__dirname, "..", "data", filename);
  try {
    if (!fs.existsSync(filePath)) {
      // Create the file with fallback data if it doesn't exist
      writeJSON(filename, fallback);
      return fallback;
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    if (!raw || raw.trim() === "") return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[fileHandler] Error reading ${filename}:`, err.message);
    return fallback;
  }
}

/**
 * Write data to a JSON file (pretty-printed).
 * @param {string} filename – path relative to backend/data/
 * @param {*} data – the data to serialize
 */
function writeJSON(filename, data) {
  const filePath = path.join(__dirname, "..", "data", filename);
  try {
    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`[fileHandler] Error writing ${filename}:`, err.message);
    throw new Error("Failed to write data file.");
  }
}

module.exports = { readJSON, writeJSON };
