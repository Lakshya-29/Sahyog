/* ============================================================
   Sahyog – app.js
   Core Application Logic: Search, Scoring, Rendering
   ============================================================ */

// ===================== FUZZY SEARCH =====================

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}

function fuzzySearch(query, schemes) {
  query = query.toLowerCase().trim();
  if (!query || query.length < 2) return schemes.map(s => ({ scheme: s, score: 1 }));
  const scored = [];
  const aliases = {
    "awas":["housing","ghar","home","pmay","house"],"kisan":["farmer","agriculture","farming","crop"],
    "ayushman":["health","hospital","medical","insurance","pmjay"],"mudra":["loan","business","entrepreneur"],
    "pension":["retirement","old age","senior"],"scholarship":["education","student","study"],
    "ujjwala":["lpg","gas","cooking","cylinder"],"sukanya":["girl","daughter","savings"],
    "fasal":["crop","bima","insurance","farming"],"svanidhi":["vendor","street","hawker"],
    "vishwakarma":["artisan","craftsman","tradesman"],"matru":["pregnancy","maternity","mother"]
  };

  schemes.forEach(scheme => {
    let score = 0;
    const nameLC = scheme.name.toLowerCase();
    const catLC = scheme.category.toLowerCase();
    const descLC = scheme.shortDesc.toLowerCase();
    const tagsStr = scheme.tags.join(" ").toLowerCase();
    const allText = `${nameLC} ${catLC} ${descLC} ${tagsStr}`;

    if (nameLC.includes(query)) score += 100;
    if (catLC.includes(query)) score += 60;
    if (tagsStr.includes(query)) score += 50;
    if (descLC.includes(query)) score += 40;

    const queryWords = query.split(/\s+/);
    queryWords.forEach(word => {
      if (word.length < 2) return;
      if (allText.includes(word)) score += 20;
      nameLC.split(/[\s\-\(\)]+/).forEach(nw => {
        if (nw.length < 2) return;
        const dist = levenshtein(word, nw);
        if (dist <= Math.floor(Math.max(word.length, nw.length) * 0.4)) score += Math.max(0, 30 - dist * 8);
      });
    });

    const abbr = scheme.name.split(/[\s\-]+/).map(w => w[0]).join("").toLowerCase();
    if (abbr.includes(query) || query.includes(abbr)) score += 40;

    Object.entries(aliases).forEach(([key, alts]) => {
      if (nameLC.includes(key)) alts.forEach(alt => { if (query.includes(alt) || alt.includes(query)) score += 35; });
    });

    if (score > 0) scored.push({ scheme, score });
  });

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

// ===================== ELIGIBILITY SCORING =====================

function calculateEligibilityScore(scheme, profile) {
  const criteria = [];
  const elig = scheme.eligibility;

  // Income (25)
  if (profile.income <= elig.incomeMax) criteria.push({ matched: true, weight: 25 });
  else if (profile.income <= elig.incomeMax * 1.5) criteria.push({ matched: true, weight: 12 });
  else criteria.push({ matched: false, weight: 25 });

  // Age (20)
  if (profile.age >= elig.ageMin && profile.age <= elig.ageMax) criteria.push({ matched: true, weight: 20 });
  else {
    const diff = Math.min(Math.abs(profile.age - elig.ageMin), Math.abs(profile.age - elig.ageMax));
    criteria.push(diff <= 5 ? { matched: true, weight: 8 } : { matched: false, weight: 20 });
  }

  // Gender (15)
  criteria.push({ matched: elig.gender === "all" || elig.gender === profile.gender, weight: 15 });

  // Category (15)
  criteria.push({ matched: elig.category.includes(profile.category), weight: 15 });

  // Occupation (15)
  const occMatch = elig.occupation === "all" || (Array.isArray(elig.occupation) && elig.occupation.includes(profile.occupation));
  criteria.push({ matched: occMatch, weight: 15 });

  // Residence (10)
  criteria.push({ matched: elig.residence.includes(profile.residence), weight: 10 });

  const total = criteria.reduce((s, c) => s + c.weight, 0);
  const matched = criteria.filter(c => c.matched).reduce((s, c) => s + c.weight, 0);
  return Math.round((matched / total) * 100);
}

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

function processEligibility(profile) {
  const scored = SCHEMES.map(s => ({ ...s, _score: calculateEligibilityScore(s, profile) }));
  scored.sort((a, b) => b._score - a._score);
  return { all: scored, recommended: scored.filter(s => s._score >= 40), missed: scored.filter(s => s._score >= 60) };
}

// ===================== CARD RENDERING =====================

function createSchemeCardHTML(scheme, options = {}) {
  const { showScore = false, isMissed = false, delay = 0 } = options;
  const score = scheme._score || 0;
  const scoreClass = score >= 70 ? "high" : score >= 40 ? "medium" : "low";

  return `
  <div class="scheme-card ${isMissed ? 'missed-highlight' : ''}" style="animation-delay:${delay}s" data-id="${scheme.id}">
    ${isMissed ? `<div class="missed-label"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> Missed Opportunity</div>` : ''}
    ${showScore ? `<div class="score-badge ${scoreClass}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg> ${score}% Match</div>` : ''}
    <div class="card-header">
      <div class="card-icon ${scheme.category}">${scheme.icon}</div>
      <div class="card-title-area">
        <div class="card-title">${scheme.name}</div>
        <div class="card-category">${capitalize(scheme.category)}</div>
      </div>
    </div>
    <p class="card-desc">${scheme.shortDesc}</p>
    <div class="card-tags">${scheme.tags.map(t => `<span class="tag tag-${t}">${capitalize(t)}</span>`).join('')}</div>
    ${showScore ? `<div class="score-bar"><div class="score-bar-fill" style="width:${score}%"></div></div>` : ''}
    <div class="card-footer">
      <span class="card-benefit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/></svg> ${scheme.benefits.length} Benefits</span>
      <a href="scheme-details.html?id=${scheme.id}" class="btn btn-outline btn-sm">View Details</a>
    </div>
  </div>`;
}

function renderSchemeCards(container, schemes, options = {}) {
  if (typeof container === "string") container = document.querySelector(container);
  if (!container) return;
  if (schemes.length === 0) {
    container.innerHTML = `<div class="empty-state"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="1"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/></svg><h3>No Schemes Found</h3><p>Try adjusting your search or filter criteria.</p></div>`;
    return;
  }
  container.innerHTML = schemes.map((s, i) => createSchemeCardHTML(s, { ...options, delay: i * 0.06 })).join('');

  // Reveal animation
  container.querySelectorAll(".scheme-card").forEach(card => {
    card.classList.add("reveal");
    const obs = new IntersectionObserver(entries => { if (entries[0].isIntersecting) card.classList.add("visible"); }, { threshold: 0.05 });
    obs.observe(card);
  });
}

// ===================== DOCUMENT CHECKLIST =====================
const userDocState = {};

function getDocState(schemeId) {
  if (!userDocState[schemeId]) {
    const scheme = getSchemeById(schemeId);
    if (!scheme) return {};
    userDocState[schemeId] = {};
    scheme.requiredDocuments.forEach(d => userDocState[schemeId][d] = false);
  }
  return userDocState[schemeId];
}

function toggleDoc(schemeId, docName) {
  const state = getDocState(schemeId);
  state[docName] = !state[docName];
}

function renderDocChecklist(containerId, schemeId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const scheme = getSchemeById(schemeId);
  if (!scheme) return;
  const docs = getDocState(schemeId);
  const checked = Object.values(docs).filter(Boolean).length;
  const total = scheme.requiredDocuments.length;
  const pct = Math.round((checked / total) * 100);

  container.innerHTML = `
    <div class="doc-progress"><strong>Document Readiness: ${checked}/${total}</strong> <span>(${pct}%)</span></div>
    <div class="score-bar" style="margin-bottom:1rem"><div class="score-bar-fill" style="width:${pct}%"></div></div>
    <div class="doc-checklist">
      ${scheme.requiredDocuments.map(doc => `
        <div class="doc-item ${docs[doc] ? 'checked' : 'missing'}" data-doc="${doc}" data-sid="${schemeId}">
          <div class="doc-check">${docs[doc] ? '✓' : ''}</div>
          <span class="doc-label">${doc}</span>
          <span class="doc-status">${docs[doc] ? 'Available' : 'Missing'}</span>
        </div>`).join('')}
    </div>`;

  container.querySelectorAll(".doc-item").forEach(item => {
    item.addEventListener("click", () => {
      toggleDoc(parseInt(item.dataset.sid), item.dataset.doc);
      renderDocChecklist(containerId, schemeId);
    });
  });
}

// ===================== COUNTER ANIMATION =====================
function animateCounters(selector) {
  document.querySelectorAll(selector || ".stat-number").forEach(el => {
    const target = parseInt(el.dataset.count);
    if (!target) return;
    let current = 0;
    const inc = target / 60;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 25);
  });
}

// ===================== FORM VALIDATION HELPER =====================
function showFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const group = input.closest(".form-group");
  if (group) group.classList.add("has-error");
  const errId = "error-" + inputId.replace("form-", "").replace("reg-", "");
  const errSpan = document.getElementById(errId);
  if (errSpan) errSpan.textContent = message;
}

function clearFormErrors(formEl) {
  formEl.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));
  formEl.querySelectorAll(".form-error").forEach(e => e.textContent = "");
}

// ===================== TOAST NOTIFICATIONS =====================
function showToast(message, type = "success") {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === "success" ? '<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
        : type === "error" ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'
        : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'}
    </svg>
    <span>${message}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("visible"));
  setTimeout(() => { toast.classList.remove("visible"); setTimeout(() => toast.remove(), 300); }, 3500);
}
