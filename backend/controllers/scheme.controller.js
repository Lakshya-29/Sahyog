/* ============================================================
   Sahyog Backend – controllers/scheme.controller.js
   Scheme data API + server-side eligibility scoring
   ============================================================ */

const { readJSON } = require("../utils/fileHandler");

// ===================== GET ALL SCHEMES =====================
async function getAllSchemes(req, res) {
  try {
    const schemes = readJSON("schemes.json", []);
    res.json({ success: true, count: schemes.length, data: schemes });
  } catch (err) {
    console.error("[scheme.getAll] Error:", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch schemes." });
  }
}

// ===================== GET SINGLE SCHEME =====================
async function getSchemeById(req, res) {
  try {
    const { id } = req.params;
    const schemes = readJSON("schemes.json", []);
    const scheme = schemes.find((s) => s.id === parseInt(id));

    if (!scheme) {
      return res.status(404).json({ success: false, message: "Scheme not found." });
    }

    res.json({ success: true, data: scheme });
  } catch (err) {
    console.error("[scheme.getById] Error:", err.message);
    res.status(500).json({ success: false, message: "Failed to fetch scheme." });
  }
}

// ===================== FILTER / ELIGIBILITY CHECK =====================
async function filterSchemes(req, res) {
  try {
    const profile = req.body;

    // Validate required fields
    const requiredFields = ["age", "gender", "category", "income", "occupation", "residence"];
    for (const field of requiredFields) {
      if (profile[field] === undefined || profile[field] === "" || profile[field] === null) {
        return res.status(400).json({ success: false, message: `Missing required field: ${field}` });
      }
    }

    profile.age = parseInt(profile.age);
    profile.income = parseInt(profile.income);

    const schemes = readJSON("schemes.json", []);

    // Calculate eligibility scores for each scheme
    const scored = schemes.map((scheme) => {
      const score = calculateEligibilityScore(scheme, profile);
      return { ...scheme, _score: score };
    });

    // Sort by score descending
    scored.sort((a, b) => b._score - a._score);

    // Categorize results
    const recommended = scored.filter((s) => s._score >= 40);
    const missed = scored.filter((s) => s._score >= 60);
    const lifeStage = determineLifeStage(profile);

    res.json({
      success: true,
      lifeStage,
      profile: {
        name: profile.name || "User",
        age: profile.age,
        gender: profile.gender,
        category: profile.category,
        income: profile.income,
        occupation: profile.occupation,
        residence: profile.residence,
      },
      results: {
        all: scored,
        recommended,
        missed,
        counts: {
          all: scored.length,
          recommended: recommended.length,
          missed: missed.length,
        },
      },
    });
  } catch (err) {
    console.error("[scheme.filter] Error:", err.message);
    res.status(500).json({ success: false, message: "Failed to process eligibility." });
  }
}

// ===================== SCORING ENGINE =====================

/**
 * Calculate eligibility score (0–100) using weighted criteria matching.
 *
 * Weights:
 *   - Income:     25 points
 *   - Age:        20 points
 *   - Gender:     15 points
 *   - Category:   15 points
 *   - Occupation: 15 points
 *   - Residence:  10 points
 */
function calculateEligibilityScore(scheme, profile) {
  const criteria = [];
  const elig = scheme.eligibility;

  // 1. Income check (weight: 25)
  if (profile.income <= elig.incomeMax) {
    criteria.push({ matched: true, weight: 25 });
  } else if (profile.income <= elig.incomeMax * 1.5) {
    // Partial match – within 150% of limit
    criteria.push({ matched: true, weight: 12 });
  } else {
    criteria.push({ matched: false, weight: 25 });
  }

  // 2. Age check (weight: 20)
  if (profile.age >= elig.ageMin && profile.age <= elig.ageMax) {
    criteria.push({ matched: true, weight: 20 });
  } else {
    const ageDiff = Math.min(
      Math.abs(profile.age - elig.ageMin),
      Math.abs(profile.age - elig.ageMax)
    );
    criteria.push(ageDiff <= 5 ? { matched: true, weight: 8 } : { matched: false, weight: 20 });
  }

  // 3. Gender check (weight: 15)
  criteria.push({
    matched: elig.gender === "all" || elig.gender === profile.gender,
    weight: 15,
  });

  // 4. Category check (weight: 15)
  criteria.push({
    matched: elig.category.includes(profile.category),
    weight: 15,
  });

  // 5. Occupation check (weight: 15)
  const occMatch =
    elig.occupation === "all" ||
    (Array.isArray(elig.occupation) && elig.occupation.includes(profile.occupation));
  criteria.push({ matched: occMatch, weight: 15 });

  // 6. Residence check (weight: 10)
  criteria.push({
    matched: elig.residence.includes(profile.residence),
    weight: 10,
  });

  // Calculate weighted percentage
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const matchedWeight = criteria.filter((c) => c.matched).reduce((sum, c) => sum + c.weight, 0);

  return Math.round((matchedWeight / totalWeight) * 100);
}

/**
 * Determine user's life-stage category based on profile data.
 */
function determineLifeStage(profile) {
  if (profile.age >= 60) return "Senior Citizen";
  if (profile.occupation === "student") return "Student";
  if (profile.occupation === "farmer") return "Farmer";
  if (profile.gender === "female") return "Woman";
  if (profile.occupation === "retired") return "Senior Citizen";
  if (["salaried", "self-employed", "business"].includes(profile.occupation)) return "Working Professional";
  if (profile.occupation === "homemaker") return "Homemaker";
  return "Citizen";
}

module.exports = { getAllSchemes, getSchemeById, filterSchemes };
