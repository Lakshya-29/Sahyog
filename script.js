/* ============================================================
   Sahyog – Citizen Support Platform
   Complete JavaScript – Data, Logic & Interactivity
   ============================================================ */

// ===================== SCHEME DATASET =====================
const SCHEMES = [
  {
    id: 1,
    name: "Pradhan Mantri Awas Yojana (PMAY)",
    category: "housing",
    icon: "🏠",
    shortDesc: "Affordable housing for all – providing financial assistance for construction or purchase of a pucca house.",
    benefits: [
      "Subsidy of up to ₹2.67 lakh on home loan interest",
      "Financial assistance up to ₹1.5 lakh for house construction",
      "Special provisions for women-headed households",
      "Coverage in both urban and rural areas"
    ],
    eligibility: {
      incomeMax: 1800000,
      ageMin: 18,
      ageMax: 70,
      gender: "all",
      category: ["ews", "obc", "sc", "st", "general"],
      occupation: "all",
      residence: ["urban", "rural", "semi-urban"],
      description: "Indian citizen, does not own a pucca house, household income below ₹18 lakh per annum."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Income Certificate",
      "Address Proof",
      "Bank Account Details",
      "Property Document (if applicable)",
      "Photograph"
    ],
    tags: ["housing", "bpl", "women", "rural"],
    applicationSteps: [
      "Visit the nearest Common Service Centre (CSC) or municipal office",
      "Fill the PMAY application form online or offline",
      "Submit required documents for verification",
      "Application is verified by local authorities",
      "If approved, subsidy is credited to the linked bank account"
    ]
  },
  {
    id: 2,
    name: "PM Kisan Samman Nidhi Yojana",
    category: "agriculture",
    icon: "🌾",
    shortDesc: "Income support of ₹6,000 per year to small and marginal farmers across India, paid in three installments.",
    benefits: [
      "₹6,000 per year in three equal installments of ₹2,000",
      "Direct benefit transfer to bank account",
      "No middleman – money reaches farmers directly",
      "Cover farming costs like seeds and fertilizers"
    ],
    eligibility: {
      incomeMax: 500000,
      ageMin: 18,
      ageMax: 100,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["farmer"],
      residence: ["rural", "semi-urban"],
      description: "Small and marginal farmers with cultivable land up to 2 hectares."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Land Ownership Records",
      "Bank Account Details",
      "Mobile Number",
      "State Domicile Certificate"
    ],
    tags: ["farmer", "rural", "bpl"],
    applicationSteps: [
      "Visit the PM Kisan official portal (pmkisan.gov.in)",
      "Click on 'New Farmer Registration'",
      "Enter Aadhaar number and state details",
      "Fill in personal and land details",
      "Submit and note the registration number for tracking"
    ]
  },
  {
    id: 3,
    name: "Ayushman Bharat – PMJAY",
    category: "health",
    icon: "🏥",
    shortDesc: "World's largest health insurance scheme providing free coverage of ₹5 lakh per family per year for secondary and tertiary care.",
    benefits: [
      "Health coverage of ₹5 lakh per family per year",
      "Covers 1,393+ medical procedures",
      "Free treatment at empaneled hospitals",
      "No restriction on family size or age",
      "Cashless and paperless treatment"
    ],
    eligibility: {
      incomeMax: 300000,
      ageMin: 0,
      ageMax: 120,
      gender: "all",
      category: ["sc", "st", "obc", "ews"],
      occupation: "all",
      residence: ["urban", "rural", "semi-urban"],
      description: "Families identified as deprived in SECC 2011 data, BPL families, and vulnerable occupational categories."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Ration Card / BPL Card",
      "Income Certificate",
      "Family ID",
      "Mobile Number"
    ],
    tags: ["health", "bpl", "sc-st", "women", "senior"],
    applicationSteps: [
      "Check eligibility on mera.pmjay.gov.in",
      "Visit nearest Ayushman Bharat Kendra or CSC",
      "Submit Aadhaar and ration card for verification",
      "Receive Ayushman Card if eligible",
      "Visit any empaneled hospital for free treatment"
    ]
  },
  {
    id: 4,
    name: "Sukanya Samriddhi Yojana",
    category: "finance",
    icon: "👧",
    shortDesc: "A savings scheme for the girl child with attractive interest rates and tax benefits under Beti Bachao Beti Padhao.",
    benefits: [
      "Interest rate of 8.2% per annum (highest among small savings)",
      "Tax benefits under Section 80C of Income Tax Act",
      "Maturity on completion of 21 years from account opening",
      "Partial withdrawal allowed after girl turns 18",
      "Minimum deposit: ₹250 per year"
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 0,
      ageMax: 10,
      gender: "female",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: "all",
      residence: ["urban", "rural", "semi-urban"],
      description: "Girl child below 10 years of age. Maximum 2 accounts per family."
    },
    requiredDocuments: [
      "Birth Certificate of Girl Child",
      "Parent/Guardian Aadhaar Card",
      "Parent/Guardian Address Proof",
      "Photograph of Guardian",
      "Bank/Post Office KYC"
    ],
    tags: ["women", "student"],
    applicationSteps: [
      "Visit any authorized bank or post office",
      "Fill the Sukanya Samriddhi account opening form",
      "Submit girl child's birth certificate and guardian documents",
      "Make the initial deposit (minimum ₹250)",
      "Receive passbook for tracking deposits and interest"
    ]
  },
  {
    id: 5,
    name: "PM Mudra Yojana (PMMY)",
    category: "finance",
    icon: "💼",
    shortDesc: "Collateral-free loans up to ₹10 lakh for small business owners, entrepreneurs, and self-employed individuals.",
    benefits: [
      "Shishu: Loans up to ₹50,000 for new businesses",
      "Kishore: Loans from ₹50,001 to ₹5,00,000",
      "Tarun: Loans from ₹5,00,001 to ₹10,00,000",
      "No collateral required",
      "Low interest rates with flexible repayment"
    ],
    eligibility: {
      incomeMax: 1000000,
      ageMin: 18,
      ageMax: 65,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["self-employed", "business", "daily-wage"],
      residence: ["urban", "rural", "semi-urban"],
      description: "Non-corporate, non-farm small/micro enterprises with funding needs up to ₹10 lakh."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "PAN Card",
      "Business Plan / Proposal",
      "Proof of Business Address",
      "Bank Statements (6 months)",
      "Photograph"
    ],
    tags: ["women", "sc-st"],
    applicationSteps: [
      "Visit any bank, NBFC, or MFI offering Mudra loans",
      "Fill the Mudra loan application form",
      "Submit business plan and required documents",
      "Bank evaluates and processes the application",
      "Loan amount is disbursed to your account"
    ]
  },
  {
    id: 6,
    name: "Atal Pension Yojana (APY)",
    category: "pension",
    icon: "🧓",
    shortDesc: "Guaranteed pension scheme for workers in the unorganized sector with fixed monthly pension from age 60.",
    benefits: [
      "Guaranteed pension of ₹1,000 to ₹5,000 per month after 60",
      "Government co-contribution of 50% for eligible subscribers",
      "Spouse receives same pension after subscriber's death",
      "Nominee gets the accumulated corpus",
      "Tax benefits under Section 80CCD"
    ],
    eligibility: {
      incomeMax: 500000,
      ageMin: 18,
      ageMax: 40,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["self-employed", "daily-wage", "farmer", "homemaker", "unemployed"],
      residence: ["urban", "rural", "semi-urban"],
      description: "Indian citizen age 18-40, not covered under any statutory social security scheme."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Bank Account / Savings Account",
      "Mobile Number",
      "Nominee Details"
    ],
    tags: ["senior", "rural", "bpl"],
    applicationSteps: [
      "Visit your bank where you hold a savings account",
      "Fill the APY registration form",
      "Choose pension amount (₹1,000 – ₹5,000)",
      "Set up auto-debit from your bank account",
      "Receive PRAN (Permanent Retirement Account Number)"
    ]
  },
  {
    id: 7,
    name: "PM Scholarship Scheme (PMSS)",
    category: "education",
    icon: "🎓",
    shortDesc: "Scholarships for children of ex-servicemen and widows of defence personnel for professional and technical education.",
    benefits: [
      "₹3,000/month for boys, ₹36,000/year",
      "₹3,000/month for girls, ₹36,000/year",
      "Duration: 1 to 5 years depending on course",
      "Covers professional degree courses like MBBS, Engineering, MBA",
      "Direct credit to student's bank account"
    ],
    eligibility: {
      incomeMax: 600000,
      ageMin: 17,
      ageMax: 25,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["student"],
      residence: ["urban", "rural", "semi-urban"],
      description: "Wards/widows of ex-servicemen, minimum 60% marks in previous exam, pursuing professional courses."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Marksheets (10th and 12th)",
      "College/University Admission Letter",
      "Bank Account Details",
      "Ex-Serviceman Certificate / Discharge Certificate",
      "Income Certificate"
    ],
    tags: ["student"],
    applicationSteps: [
      "Visit the KSB (Kendriya Sainik Board) portal",
      "Register and fill the online application form",
      "Upload marksheets and supporting documents",
      "Application verified by Zila Sainik Board",
      "Scholarship credited to bank account upon approval"
    ]
  },
  {
    id: 8,
    name: "PM Ujjwala Yojana 2.0",
    category: "energy",
    icon: "🔥",
    shortDesc: "Free LPG connections and subsidized refills for women from BPL households to promote clean cooking fuel.",
    benefits: [
      "Free LPG connection with deposit-free cylinder",
      "First refill and stove provided free of cost",
      "Subsidized refills for continued use",
      "Reduces indoor air pollution and health risks",
      "Empowers women with clean cooking fuel"
    ],
    eligibility: {
      incomeMax: 200000,
      ageMin: 18,
      ageMax: 100,
      gender: "female",
      category: ["sc", "st", "obc", "ews"],
      occupation: "all",
      residence: ["rural", "semi-urban"],
      description: "Women from BPL households who do not have an existing LPG connection."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "BPL Ration Card",
      "Bank Account Details",
      "Passport Size Photograph",
      "Address Proof"
    ],
    tags: ["women", "bpl", "rural"],
    applicationSteps: [
      "Visit the nearest LPG distributor",
      "Fill Ujjwala Yojana application form",
      "Submit BPL card, Aadhaar, and bank details",
      "Distributor verifies and processes application",
      "Receive free LPG connection, cylinder, and stove"
    ]
  },
  {
    id: 9,
    name: "Stand Up India Scheme",
    category: "finance",
    icon: "🚀",
    shortDesc: "Bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs to set up greenfield enterprises.",
    benefits: [
      "Loans from ₹10 lakh to ₹1 crore",
      "Covers up to 75% of the project cost",
      "Loan repayable in 7 years with max moratorium of 18 months",
      "Working capital loan available as per norms",
      "Dedicated support through SIDBI and NABARD"
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 18,
      ageMax: 65,
      gender: "all",
      category: ["sc", "st"],
      occupation: ["self-employed", "business", "unemployed"],
      residence: ["urban", "rural", "semi-urban"],
      description: "SC/ST or women entrepreneurs setting up a greenfield enterprise in manufacturing, services, or trading."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "PAN Card",
      "Caste Certificate (for SC/ST)",
      "Business Project Report",
      "Bank Statements",
      "Address and Identity Proof"
    ],
    tags: ["sc-st", "women"],
    applicationSteps: [
      "Visit standupmitra.in and register as a borrower",
      "Select the type of enterprise and loan category",
      "Connect with nearest bank branch through the portal",
      "Submit project report and required documents",
      "Bank sanctions loan after due diligence"
    ]
  },
  {
    id: 10,
    name: "PM Vishwakarma Yojana",
    category: "employment",
    icon: "🔨",
    shortDesc: "End-to-end support for traditional artisans and craftspeople through skills, tools, loans, and market access.",
    benefits: [
      "Free skill training for 5-15 days with ₹500/day stipend",
      "Toolkit grant of up to ₹15,000",
      "Collateral-free loans: ₹1 lakh (first tranche), ₹2 lakh (second tranche)",
      "Concessional interest rate of 5%",
      "PM Vishwakarma Certificate and ID Card"
    ],
    eligibility: {
      incomeMax: 500000,
      ageMin: 18,
      ageMax: 65,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["self-employed", "daily-wage"],
      residence: ["urban", "rural", "semi-urban"],
      description: "Traditional artisans/craftspeople working in one of 18 identified trades (carpenter, blacksmith, potter, etc.)."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Bank Account Details",
      "Mobile Number",
      "Proof of Trade / Self-Declaration",
      "Photograph"
    ],
    tags: ["rural", "bpl"],
    applicationSteps: [
      "Visit CSC or pmvishwakarma.gov.in",
      "Register with Aadhaar and biometric verification",
      "Submit trade details and required documents",
      "Receive PM Vishwakarma Certificate and ID",
      "Access skill training, toolkit, and credit support"
    ]
  },
  {
    id: 11,
    name: "National Apprenticeship Promotion Scheme",
    category: "education",
    icon: "📚",
    shortDesc: "Promotes apprenticeship training for youth by sharing 25% of the stipend with employers up to ₹1,500/month.",
    benefits: [
      "Government shares 25% of stipend (max ₹1,500/month)",
      "Practical industry training for 6 months to 3 years",
      "National Apprenticeship Certificate on completion",
      "Improved employability and industry-ready skills",
      "Covers all sectors: IT, manufacturing, services, etc."
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 16,
      ageMax: 30,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["student", "unemployed"],
      residence: ["urban", "rural", "semi-urban"],
      description: "Indian citizens aged 16-30, minimum 10th pass, seeking industry training and employment."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Educational Certificates",
      "Bank Account Details",
      "Passport Size Photograph",
      "Mobile Number"
    ],
    tags: ["student"],
    applicationSteps: [
      "Register on apprenticeshipindia.gov.in",
      "Search for apprenticeship opportunities by trade and location",
      "Apply to preferred establishments",
      "If selected, sign apprenticeship contract",
      "Complete training and receive National Certificate"
    ]
  },
  {
    id: 12,
    name: "PM Matru Vandana Yojana (PMMVY)",
    category: "women",
    icon: "🤰",
    shortDesc: "Cash incentive of ₹5,000 for pregnant and lactating women for the first living child for health and nutrition.",
    benefits: [
      "₹5,000 in three installments for first child",
      "Additional ₹6,000 for birth at government facility (JSY)",
      "Promotes institutional delivery and nutrition",
      "Compensates for wage loss during pregnancy",
      "Improved maternal and child health outcomes"
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 19,
      ageMax: 45,
      gender: "female",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: "all",
      residence: ["urban", "rural", "semi-urban"],
      description: "Pregnant and lactating women for the first living child. Must register pregnancy at Anganwadi centre."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Bank / Post Office Account Passbook",
      "MCP (Mother and Child Protection) Card",
      "Identity Proof of Husband",
      "Mobile Number"
    ],
    tags: ["women"],
    applicationSteps: [
      "Register at nearest Anganwadi Centre or health facility",
      "Fill PMMVY form and submit MCP card",
      "Receive first installment after pregnancy registration",
      "Second installment after 6 months of pregnancy",
      "Third installment after child's birth is registered and first vaccination"
    ]
  },
  {
    id: 13,
    name: "PM Fasal Bima Yojana (PMFBY)",
    category: "insurance",
    icon: "🌱",
    shortDesc: "Crop insurance scheme providing financial protection to farmers against crop loss due to natural calamities.",
    benefits: [
      "Coverage for crop loss from natural calamities, pests, diseases",
      "Low premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial crops",
      "Fast claim settlement using technology and drones",
      "Post-harvest loss coverage up to 14 days",
      "Individual farm-level loss assessment using satellite imagery"
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 18,
      ageMax: 80,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["farmer"],
      residence: ["rural", "semi-urban"],
      description: "All farmers growing notified crops in notified areas. Both loanee and non-loanee farmers eligible."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Land Records / Khasra Number",
      "Bank Account Details",
      "Sowing Certificate from Agriculture Dept",
      "Share Cropper Agreement (if applicable)"
    ],
    tags: ["farmer", "rural"],
    applicationSteps: [
      "Visit nearest bank, CSC, or pmfby.gov.in",
      "Fill the crop insurance proposal form",
      "Submit land records and sowing details",
      "Pay subsidized premium amount",
      "In case of crop loss, report to insurance company within 72 hours"
    ]
  },
  {
    id: 14,
    name: "Senior Citizen Savings Scheme (SCSS)",
    category: "pension",
    icon: "🏦",
    shortDesc: "Safe investment with guaranteed returns for senior citizens, offering quarterly interest payouts and tax benefits.",
    benefits: [
      "Interest rate of 8.2% per annum (Q2 2024)",
      "Quarterly interest payout directly to bank",
      "Maximum investment up to ₹30 lakh",
      "Tax benefit under Section 80C up to ₹1.5 lakh",
      "5-year tenure, extendable by 3 years"
    ],
    eligibility: {
      incomeMax: 99999999,
      ageMin: 60,
      ageMax: 120,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: "all",
      residence: ["urban", "rural", "semi-urban"],
      description: "Indian citizen aged 60+, or 55+ for retired civilian employees, or 50+ for retired defence personnel."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "PAN Card",
      "Age Proof (Birth Certificate/Passport)",
      "Bank Account Details",
      "Passport Size Photograph",
      "Retirement Proof (if below 60)"
    ],
    tags: ["senior"],
    applicationSteps: [
      "Visit any post office or authorized bank",
      "Fill the SCSS account opening form",
      "Submit age proof and identity documents",
      "Make investment by cheque/demand draft",
      "Receive SCSS passbook for tracking"
    ]
  },
  {
    id: 15,
    name: "PM SVANidhi – Street Vendor Loan",
    category: "finance",
    icon: "🛒",
    shortDesc: "Micro-credit facility providing affordable loans up to ₹50,000 to street vendors for livelihood restoration.",
    benefits: [
      "Working capital loan: ₹10,000 (first), ₹20,000 (second), ₹50,000 (third)",
      "Interest subsidy of 7% on timely repayment",
      "Cashback incentive on digital transactions",
      "No collateral required",
      "Build credit history for future formal borrowing"
    ],
    eligibility: {
      incomeMax: 300000,
      ageMin: 18,
      ageMax: 65,
      gender: "all",
      category: ["general", "obc", "sc", "st", "ews"],
      occupation: ["self-employed", "daily-wage"],
      residence: ["urban", "semi-urban"],
      description: "Street vendors with a vending certificate or letter of recommendation from urban local body."
    },
    requiredDocuments: [
      "Aadhaar Card",
      "Vending Certificate or Letter of Recommendation",
      "Bank Account Details",
      "Passport Size Photograph",
      "Mobile Number"
    ],
    tags: ["bpl", "rural"],
    applicationSteps: [
      "Visit pmsvanidhi.mohua.gov.in",
      "Register and fill the online application",
      "Submit vending certificate and Aadhaar",
      "Lending institution verifies and sanctions loan",
      "Loan disbursed to bank account; repay in 12 monthly installments"
    ]
  }
];

// ===================== CATEGORY ICONS MAPPING =====================
const CATEGORY_EMOJI = {
  housing: "🏠",
  health: "🏥",
  education: "🎓",
  agriculture: "🌾",
  finance: "💰",
  women: "👩",
  pension: "🧓",
  energy: "🔥",
  employment: "💼",
  insurance: "🛡️"
};

// ===================== DOM REFERENCES =====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===================== NAVBAR LOGIC =====================
(function initNavbar() {
  const navbar = $("#navbar");
  const hamburger = $("#hamburger");
  const navLinks = $("#nav-links");
  const navLinksAll = $$(".nav-link");

  // Scroll effect
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  });

  // Hamburger toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  // Close menu on link click
  navLinksAll.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  // Active link on scroll
  const sections = ["home", "how-it-works", "schemes", "eligibility"];
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - 120) {
        current = id;
      }
    });
    navLinksAll.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === current);
    });
  });
})();

// ===================== SEARCH LOGIC =====================
(function initSearch() {
  const toggleBtn = $("#search-toggle-btn");
  const overlay = $("#search-overlay");
  const closeBtn = $("#search-close-btn");
  const input = $("#global-search");
  const resultsDiv = $("#search-results");

  toggleBtn.addEventListener("click", () => {
    overlay.classList.add("active");
    setTimeout(() => input.focus(), 100);
  });

  closeBtn.addEventListener("click", closeSearch);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSearch();
    // Ctrl+K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      overlay.classList.add("active");
      setTimeout(() => input.focus(), 100);
    }
  });

  function closeSearch() {
    overlay.classList.remove("active");
    input.value = "";
    resultsDiv.innerHTML = "";
  }

  input.addEventListener("input", () => {
    const query = input.value.trim();
    if (query.length < 2) {
      resultsDiv.innerHTML = "";
      return;
    }
    const results = fuzzySearch(query, SCHEMES);
    renderSearchResults(results, resultsDiv);
  });
})();

/**
 * Fuzzy Search Implementation
 * Supports: typo tolerance, partial matching, and keyword matching
 */
function fuzzySearch(query, schemes) {
  query = query.toLowerCase().trim();
  const scored = [];

  schemes.forEach((scheme) => {
    let score = 0;
    const nameLC = scheme.name.toLowerCase();
    const catLC = scheme.category.toLowerCase();
    const descLC = scheme.shortDesc.toLowerCase();
    const tagsStr = scheme.tags.join(" ").toLowerCase();
    const allText = `${nameLC} ${catLC} ${descLC} ${tagsStr}`;

    // Exact substring in name
    if (nameLC.includes(query)) {
      score += 100;
    }

    // Exact substring in category
    if (catLC.includes(query)) {
      score += 60;
    }

    // Exact substring in tags
    if (tagsStr.includes(query)) {
      score += 50;
    }

    // Exact substring in description
    if (descLC.includes(query)) {
      score += 40;
    }

    // Word-level matching
    const queryWords = query.split(/\s+/);
    queryWords.forEach((word) => {
      if (word.length < 2) return;
      if (allText.includes(word)) {
        score += 20;
      }
      // Fuzzy match each word against scheme name words
      const nameWords = nameLC.split(/[\s\-\(\)]+/);
      nameWords.forEach((nw) => {
        if (nw.length < 2) return;
        const dist = levenshtein(word, nw);
        const maxLen = Math.max(word.length, nw.length);
        if (dist <= Math.floor(maxLen * 0.4)) {
          score += Math.max(0, 30 - dist * 8);
        }
      });
    });

    // Abbreviation matching
    const abbreviation = scheme.name
      .split(/[\s\-]+/)
      .map((w) => w[0])
      .join("")
      .toLowerCase();
    if (abbreviation.includes(query) || query.includes(abbreviation)) {
      score += 40;
    }

    // Common aliases / keywords
    const aliases = {
      "awas": ["housing", "ghar", "home", "pmay", "house"],
      "kisan": ["farmer", "agriculture", "farming", "crop"],
      "ayushman": ["health", "hospital", "medical", "insurance", "pmjay"],
      "mudra": ["loan", "business", "entrepreneur"],
      "pension": ["retirement", "old age", "senior"],
      "scholarship": ["education", "student", "study"],
      "ujjwala": ["lpg", "gas", "cooking", "cylinder"],
      "sukanya": ["girl", "daughter", "savings"],
      "fasal": ["crop", "bima", "insurance", "farming"],
      "svanidhi": ["vendor", "street", "hawker"],
      "vishwakarma": ["artisan", "craftsman", "tradesman"],
      "matru": ["pregnancy", "maternity", "mother"]
    };

    Object.entries(aliases).forEach(([key, alts]) => {
      if (nameLC.includes(key)) {
        alts.forEach((alt) => {
          if (query.includes(alt) || alt.includes(query)) {
            score += 35;
          }
        });
      }
    });

    if (score > 0) {
      scored.push({ scheme, score });
    }
  });

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

/**
 * Levenshtein distance (edit distance) – no external libraries
 */
function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] =
        a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

/**
 * Render search results dropdown
 */
function renderSearchResults(results, container) {
  if (results.length === 0) {
    container.innerHTML = `<div class="search-no-results">No schemes found. Try a different keyword.</div>`;
    return;
  }

  container.innerHTML = results
    .slice(0, 8)
    .map((r) => {
      const s = r.scheme;
      const catClass = s.category;
      return `
        <div class="search-result-item" data-id="${s.id}">
          <div class="search-result-icon card-icon ${catClass}">${s.icon}</div>
          <div class="search-result-text">
            <strong>${s.name}</strong>
            <span>${capitalize(s.category)} • ${s.tags.map(capitalize).join(", ")}</span>
          </div>
        </div>`;
    })
    .join("");

  container.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const id = parseInt(item.dataset.id);
      const scheme = SCHEMES.find((s) => s.id === id);
      if (scheme) {
        openSchemeModal(scheme);
        // Close search
        $("#search-overlay").classList.remove("active");
        $("#global-search").value = "";
        container.innerHTML = "";
      }
    });
  });
}

// ===================== HERO COUNTER ANIMATION =====================
(function initCounters() {
  const counters = $$(".stat-number");
  let started = false;

  function startCounting() {
    if (started) return;
    started = true;
    counters.forEach((el) => {
      const target = parseInt(el.dataset.count);
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(current);
      }, 25);
    });
  }

  // Start when hero is visible
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) startCounting();
    },
    { threshold: 0.5 }
  );
  const heroStats = $(".hero-stats");
  if (heroStats) observer.observe(heroStats);
})();

// ===================== SCROLL REVEAL ANIMATION =====================
(function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  // Observe elements
  setTimeout(() => {
    $$(".step-card, .section-header, .scheme-card").forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }, 100);
})();

// ===================== FEATURED SCHEMES =====================
(function initFeaturedSchemes() {
  renderSchemesGrid(SCHEMES, "#featured-schemes-grid", false);

  // Filter buttons
  const filterBtns = $$("#scheme-filters .filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      const filtered =
        filter === "all"
          ? SCHEMES
          : SCHEMES.filter(
              (s) =>
                s.category === filter ||
                s.tags.includes(filter)
            );
      renderSchemesGrid(filtered, "#featured-schemes-grid", false);
    });
  });
})();

/**
 * Render scheme cards into a grid container
 * @param {Array} schemes - schemes to render
 * @param {string} containerSel - CSS selector for container
 * @param {boolean} showScore - whether to show match score
 * @param {boolean} isMissed - whether these are missed opportunities
 */
function renderSchemesGrid(schemes, containerSel, showScore, isMissed = false) {
  const container = $(containerSel);
  if (!container) return;

  if (schemes.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = schemes
    .map((s, i) => {
      const score = s._score || 0;
      const scoreClass = score >= 70 ? "high" : score >= 40 ? "medium" : "low";

      return `
      <div class="scheme-card ${isMissed ? "missed-highlight" : ""}" style="animation-delay: ${i * 0.08}s" data-id="${s.id}">
        ${
          isMissed
            ? `<div class="missed-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Missed Opportunity
              </div>`
            : ""
        }
        ${
          showScore
            ? `<div class="score-badge ${scoreClass}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>
                ${score}% Match
              </div>`
            : ""
        }
        <div class="card-header">
          <div class="card-icon ${s.category}">${s.icon}</div>
          <div class="card-title-area">
            <div class="card-title">${s.name}</div>
            <div class="card-category">${capitalize(s.category)}</div>
          </div>
        </div>
        <p class="card-desc">${s.shortDesc}</p>
        <div class="card-tags">
          ${s.tags.map((t) => `<span class="tag tag-${t}">${capitalize(t)}</span>`).join("")}
        </div>
        ${
          showScore
            ? `<div class="score-bar"><div class="score-bar-fill" style="width: ${score}%"></div></div>`
            : ""
        }
        <div class="card-footer">
          <span class="card-benefit">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/></svg>
            ${s.benefits.length} Benefits
          </span>
          <button class="btn btn-outline btn-sm view-details-btn" data-id="${s.id}">View Details</button>
        </div>
      </div>`;
    })
    .join("");

  // Attach click handlers
  container.querySelectorAll(".view-details-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      const scheme = SCHEMES.find((s) => s.id === id);
      if (scheme) openSchemeModal(scheme);
    });
  });

  // Observe for reveal animation
  container.querySelectorAll(".scheme-card").forEach((card) => {
    card.classList.add("reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) card.classList.add("visible");
      },
      { threshold: 0.05 }
    );
    observer.observe(card);
  });
}

// ===================== SCHEME MODAL =====================
const modalOverlay = $("#modal-overlay");
const modalBody = $("#modal-body");
const modalCloseBtn = $("#modal-close");

// Store user's document possession state per scheme
const userDocState = {};

function openSchemeModal(scheme) {
  // Initialize document state if not present
  if (!userDocState[scheme.id]) {
    userDocState[scheme.id] = {};
    scheme.requiredDocuments.forEach((doc) => {
      userDocState[scheme.id][doc] = false;
    });
  }

  const docs = userDocState[scheme.id];
  const checkedCount = Object.values(docs).filter(Boolean).length;
  const totalDocs = scheme.requiredDocuments.length;
  const readinessPercent = Math.round((checkedCount / totalDocs) * 100);

  modalBody.innerHTML = `
    <div class="modal-header">
      <div class="modal-icon card-icon ${scheme.category}">${scheme.icon}</div>
      <div class="modal-title-area">
        <h2>${scheme.name}</h2>
        <span class="card-category">${capitalize(scheme.category)}</span>
        <div class="card-tags" style="margin-top:0.5rem">
          ${scheme.tags.map((t) => `<span class="tag tag-${t}">${capitalize(t)}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="modal-section">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        About This Scheme
      </h3>
      <p>${scheme.shortDesc}</p>
    </div>

    <div class="modal-section">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Benefits
      </h3>
      <ul>
        ${scheme.benefits.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>

    <div class="modal-section">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
        Eligibility
      </h3>
      <p>${scheme.eligibility.description}</p>
    </div>

    <div class="modal-section">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
        Document Readiness (${checkedCount}/${totalDocs} – ${readinessPercent}%)
      </h3>
      <div class="score-bar" style="margin-bottom:1rem"><div class="score-bar-fill" style="width:${readinessPercent}%"></div></div>
      <div class="doc-checklist" id="doc-checklist-${scheme.id}">
        ${scheme.requiredDocuments
          .map(
            (doc) => `
          <div class="doc-item ${docs[doc] ? "checked" : "missing"}" data-doc="${doc}" data-scheme-id="${scheme.id}">
            <div class="doc-check">${docs[doc] ? "✓" : ""}</div>
            <span class="doc-label">${doc}</span>
            <span class="doc-status">${docs[doc] ? "Available" : "Missing"}</span>
          </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="modal-section">
      <h3>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9,11 12,14 22,4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
        How to Apply
      </h3>
      <div class="app-steps">
        ${scheme.applicationSteps.map((step) => `<div class="app-step">${step}</div>`).join("")}
      </div>
    </div>
  `;

  // Attach document toggle handlers
  modalBody.querySelectorAll(".doc-item").forEach((item) => {
    item.addEventListener("click", () => {
      const docName = item.dataset.doc;
      const schemeId = parseInt(item.dataset.schemeId);
      userDocState[schemeId][docName] = !userDocState[schemeId][docName];
      // Re-render modal
      const scheme = SCHEMES.find((s) => s.id === schemeId);
      openSchemeModal(scheme);
    });
  });

  // Show modal
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

modalCloseBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// ===================== ELIGIBILITY FORM =====================
const eligibilityForm = $("#eligibility-form");
const dashboard = $("#dashboard");
const resultsGrid = $("#results-grid");
const loadingState = $("#loading-state");
const noResults = $("#no-results");

eligibilityForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  const profile = getFormData();

  // Show dashboard, hide form section
  $(".eligibility-section").style.display = "none";
  dashboard.style.display = "block";

  // Show loading state
  loadingState.style.display = "block";
  resultsGrid.innerHTML = "";
  noResults.style.display = "none";

  // Scroll to dashboard
  dashboard.scrollIntoView({ behavior: "smooth", block: "start" });

  // Simulate processing delay for UX
  setTimeout(() => {
    loadingState.style.display = "none";
    processEligibility(profile);
  }, 1500);
});

// Reset form
$("#form-reset-btn").addEventListener("click", () => {
  // Clear errors
  $$(".form-group").forEach((g) => g.classList.remove("has-error"));
  $$(".form-error").forEach((e) => (e.textContent = ""));
});

// Back to form
$("#back-to-form").addEventListener("click", () => {
  dashboard.style.display = "none";
  $(".eligibility-section").style.display = "block";
  $(".eligibility-section").scrollIntoView({ behavior: "smooth" });
});

/**
 * Get form data as an object
 */
function getFormData() {
  return {
    name: $("#form-name").value.trim(),
    age: parseInt($("#form-age").value),
    gender: $("#form-gender").value,
    category: $("#form-category").value,
    income: parseInt($("#form-income").value),
    occupation: $("#form-occupation").value,
    state: $("#form-state").value,
    residence: $("#form-residence").value,
    education: $("#form-education").value,
    disability: $("#form-disability").value,
    marital: $("#form-marital").value
  };
}

/**
 * Form validation
 */
function validateForm() {
  let valid = true;
  const fields = [
    { id: "form-name", msg: "Please enter your full name" },
    { id: "form-age", msg: "Please enter a valid age (1-120)" },
    { id: "form-gender", msg: "Please select your gender" },
    { id: "form-category", msg: "Please select your category" },
    { id: "form-income", msg: "Please enter your annual income" },
    { id: "form-occupation", msg: "Please select your occupation" },
    { id: "form-state", msg: "Please select your state" },
    { id: "form-residence", msg: "Please select residence type" }
  ];

  // Clear previous
  $$(".form-group").forEach((g) => g.classList.remove("has-error"));
  $$(".form-error").forEach((e) => (e.textContent = ""));

  fields.forEach((f) => {
    const input = $(`#${f.id}`);
    const errorSpan = $(`#error-${f.id.replace("form-", "")}`);
    const group = input.closest(".form-group");

    if (!input.value || input.value.trim() === "") {
      group.classList.add("has-error");
      if (errorSpan) errorSpan.textContent = f.msg;
      valid = false;
    }
  });

  // Special validation for age
  const ageVal = parseInt($("#form-age").value);
  if (ageVal && (ageVal < 1 || ageVal > 120)) {
    const group = $("#form-age").closest(".form-group");
    group.classList.add("has-error");
    $("#error-age").textContent = "Age must be between 1 and 120";
    valid = false;
  }

  // Special validation for income
  const incomeVal = parseInt($("#form-income").value);
  if (incomeVal !== undefined && incomeVal < 0) {
    const group = $("#form-income").closest(".form-group");
    group.classList.add("has-error");
    $("#error-income").textContent = "Income cannot be negative";
    valid = false;
  }

  return valid;
}

// ===================== ELIGIBILITY SCORING ENGINE =====================
/**
 * Process user profile against all schemes
 * Calculate eligibility score for each scheme
 */
function processEligibility(profile) {
  // Determine life stage
  const lifeStage = determineLifeStage(profile);

  // Update profile summary
  updateProfileSummary(profile, lifeStage);

  // Calculate scores for each scheme
  const scoredSchemes = SCHEMES.map((scheme) => {
    const score = calculateEligibilityScore(scheme, profile);
    return { ...scheme, _score: score };
  });

  // Sort by score descending
  scoredSchemes.sort((a, b) => b._score - a._score);

  // Recommended: score >= 40
  const recommended = scoredSchemes.filter((s) => s._score >= 40);

  // Missed opportunities: score >= 60 (high match but user may not know)
  const missed = scoredSchemes.filter((s) => s._score >= 60);

  // Update tab counts
  $("#count-recommended").textContent = recommended.length;
  $("#count-missed").textContent = missed.length;
  $("#count-all").textContent = scoredSchemes.length;

  // Store for tab switching
  window._dashboardData = { recommended, missed, all: scoredSchemes };

  // Show recommended by default
  showDashboardTab("recommended");

  // Setup tabs
  initDashboardTabs();
}

/**
 * Calculate eligibility score (0–100) based on criteria matching
 */
function calculateEligibilityScore(scheme, profile) {
  const criteria = [];
  const elig = scheme.eligibility;

  // 1. Income check (weight: 25)
  if (profile.income <= elig.incomeMax) {
    criteria.push({ matched: true, weight: 25 });
  } else {
    // Partial match if within 150% of limit
    if (profile.income <= elig.incomeMax * 1.5) {
      criteria.push({ matched: true, weight: 12 });
    } else {
      criteria.push({ matched: false, weight: 25 });
    }
  }

  // 2. Age check (weight: 20)
  if (profile.age >= elig.ageMin && profile.age <= elig.ageMax) {
    criteria.push({ matched: true, weight: 20 });
  } else {
    // Close to range – partial
    const ageDiff = Math.min(
      Math.abs(profile.age - elig.ageMin),
      Math.abs(profile.age - elig.ageMax)
    );
    if (ageDiff <= 5) {
      criteria.push({ matched: true, weight: 8 });
    } else {
      criteria.push({ matched: false, weight: 20 });
    }
  }

  // 3. Gender check (weight: 15)
  if (elig.gender === "all" || elig.gender === profile.gender) {
    criteria.push({ matched: true, weight: 15 });
  } else {
    criteria.push({ matched: false, weight: 15 });
  }

  // 4. Category check (weight: 15)
  if (elig.category.includes(profile.category)) {
    criteria.push({ matched: true, weight: 15 });
  } else {
    criteria.push({ matched: false, weight: 15 });
  }

  // 5. Occupation check (weight: 15)
  if (elig.occupation === "all" || (Array.isArray(elig.occupation) && elig.occupation.includes(profile.occupation))) {
    criteria.push({ matched: true, weight: 15 });
  } else {
    criteria.push({ matched: false, weight: 15 });
  }

  // 6. Residence check (weight: 10)
  if (elig.residence.includes(profile.residence)) {
    criteria.push({ matched: true, weight: 10 });
  } else {
    criteria.push({ matched: false, weight: 10 });
  }

  // Calculate weighted score
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const matchedWeight = criteria
    .filter((c) => c.matched)
    .reduce((sum, c) => sum + c.weight, 0);

  return Math.round((matchedWeight / totalWeight) * 100);
}

/**
 * Determine user's life stage
 */
function determineLifeStage(profile) {
  if (profile.age >= 60) return "Senior Citizen";
  if (profile.occupation === "student") return "Student";
  if (profile.occupation === "farmer") return "Farmer";
  if (profile.gender === "female") return "Woman";
  if (profile.occupation === "retired") return "Senior Citizen";
  if (["salaried", "self-employed", "business"].includes(profile.occupation))
    return "Working Professional";
  if (profile.occupation === "homemaker") return "Homemaker";
  return "Citizen";
}

/**
 * Update the profile summary bar
 */
function updateProfileSummary(profile, lifeStage) {
  const avatar = $("#profile-avatar");
  const namEl = $("#profile-name");
  const metaEl = $("#profile-meta");
  const lifestageBadge = $("#lifestage-badge");

  avatar.textContent = profile.name.charAt(0).toUpperCase();
  namEl.textContent = profile.name;
  metaEl.textContent = `${profile.age} yrs • ${capitalize(profile.gender)} • ${capitalize(profile.category.toUpperCase())} • ₹${profile.income.toLocaleString("en-IN")}/yr • ${capitalize(profile.residence)}`;
  lifestageBadge.textContent = lifeStage;
}

/**
 * Dashboard tab switching
 */
function initDashboardTabs() {
  const tabs = $$(".dash-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      showDashboardTab(tab.dataset.tab);
    });
  });
}

function showDashboardTab(tabName) {
  const data = window._dashboardData;
  if (!data) return;

  let schemes, isMissed;

  switch (tabName) {
    case "recommended":
      schemes = data.recommended;
      isMissed = false;
      break;
    case "missed":
      schemes = data.missed;
      isMissed = true;
      break;
    case "all-results":
      schemes = data.all;
      isMissed = false;
      break;
    default:
      schemes = data.recommended;
      isMissed = false;
  }

  if (schemes.length === 0) {
    resultsGrid.innerHTML = "";
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
    renderSchemesGrid(schemes, "#results-grid", true, isMissed);
  }
}

// ===================== SCROLL TO TOP =====================
(function initScrollTop() {
  // Create button dynamically
  const btn = document.createElement("button");
  btn.className = "scroll-top";
  btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>`;
  btn.setAttribute("aria-label", "Scroll to top");
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

// ===================== SMOOTH SCROLL FOR ANCHORS =====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ===================== UTILITY =====================
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, " ");
}

// ===================== INIT =====================
console.log("🏛️ Sahyog – Citizen Support Platform loaded successfully.");
