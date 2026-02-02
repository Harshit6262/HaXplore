// ===== MULTILINGUAL SUPPORT =====

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.find_bins": "Find Bins",
    "nav.scan": "Scan Waste",
    "nav.profile": "My Profile",
    "nav.leaderboard": "Leaderboard",
    "nav.admin": "Admin",

    // Home Page
    "home.title": "Smart E-Waste Recycling",
    "home.subtitle": "Made Easy",
    "home.description":
      "Find nearby bins, recycle your electronics, and earn rewards while saving the planet",
    "home.find_bin": "Find Nearest Bin",
    "home.scan": "Scan E-Waste",
    "home.items_recycled": "Items Recycled",
    "home.active_users": "Active Users",
    "home.co2_saved": "CO₂ Saved",

    // Bin Finder
    "finder.title": "Find Bins",
    "finder.subtitle": "Select waste type and find nearest bins",
    "finder.what": "What are you recycling?",
    "finder.all": "All Items",
    "finder.phones": "Phones",
    "finder.laptops": "Laptops",
    "finder.batteries": "Batteries",
    "finder.chargers": "Chargers",
    "finder.cables": "Cables",
    "finder.earphones": "Earphones",
    "finder.peripherals": "Peripherals",
    "finder.filters": "Filters",
    "finder.open_only": "Open bins only",
    "finder.not_full": "Not full",
    "finder.nearby": "Within 5 km",
    "finder.sort": "Sort by",
    "finder.nearest": "Nearest first",
    "finder.availability": "Most available",
    "finder.rating": "Highest rated",
    "finder.nearby_bins": "Nearby Bins",
    "finder.use_location": "Use My Location",
    "finder.map": "Map",
    "finder.list": "List",
    "finder.loading": "Loading bins...",
    "finder.distance": "km away",
    "finder.open": "Open",
    "finder.closed": "Closed",
    "finder.maintenance": "Maintenance",
    "finder.fill_level": "Fill Level",
    "finder.accepted": "Accepted Items",
    "finder.rating_label": "Rating",
    "finder.get_directions": "Get Directions",
    "finder.scan_qr": "Scan QR Code",

    // Scan Page
    "scan.title": "Scan E-Waste",
    "scan.upload": "Upload Image",
    "scan.or": "or",
    "scan.camera": "Use Camera",
    "scan.drag_drop": "Drag and drop image here",
    "scan.analyze": "Analyzing...",
    "scan.detected": "Detected Item",
    "scan.confidence": "Confidence",
    "scan.value": "Estimated Value",
    "scan.co2_impact": "Environmental Impact",
    "scan.co2_saved": "CO₂ Equivalent Saved",
    "scan.confirm": "Confirm & Earn Points",
    "scan.verify": "Verify Manually",

    // Profile
    "profile.title": "My Profile",
    "profile.stats": "Your Statistics",
    "profile.points": "Points",
    "profile.items": "Items",
    "profile.co2": "CO₂ Saved",
    "profile.achievements": "Achievements",
    "profile.history": "Recycling History",
    "profile.rewards": "Rewards",
    "profile.impact": "My Impact",
    "profile.total_points": "Total Points",
    "profile.redeem": "Redeem Reward",

    // Leaderboard
    "leaderboard.title": "Community Leaderboard",
    "leaderboard.subtitle": "Join our global recycling champions",
    "leaderboard.global": "Global Rankings",
    "leaderboard.monthly": "Monthly Challenge",
    "leaderboard.challenges": "Community Challenges",
    "leaderboard.rank": "Rank",
    "leaderboard.user": "User",
    "leaderboard.items": "Items Recycled",
    "leaderboard.points_earned": "Points Earned",
    "leaderboard.streak": "Streak",
    "leaderboard.your_rank": "Your Rank",
    "leaderboard.view_profile": "View Full Profile",

    // Common
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.success": "Success",
    "common.cancel": "Cancel",
    "common.submit": "Submit",
    "common.close": "Close",
  },

  hi: {
    // Navigation
    "nav.home": "होम",
    "nav.find_bins": "बिन खोजें",
    "nav.scan": "कचरा स्कैन करें",
    "nav.profile": "मेरी प्रोफाइल",
    "nav.leaderboard": "लीडरबोर्ड",
    "nav.admin": "एडमिन",

    // Home Page
    "home.title": "स्मार्ट ई-वेस्ट रीसाइक्लिंग",
    "home.subtitle": "आसान बनाया गया",
    "home.description":
      "आसपास के बिन खोजें, अपने इलेक्ट्रॉनिक्स को रीसाइक्ल करें और पुरस्कार जीतें",
    "home.find_bin": "निकटतम बिन खोजें",
    "home.scan": "कचरा स्कैन करें",
    "home.items_recycled": "रीसाइक्ल किए गए आइटम",
    "home.active_users": "सक्रिय उपयोगकर्ता",
    "home.co2_saved": "CO₂ बचाया गया",

    // Bin Finder
    "finder.title": "बिन खोजें",
    "finder.subtitle": "कचरे का प्रकार चुनें और निकटतम बिन खोजें",
    "finder.what": "आप क्या रीसाइक्ल कर रहे हैं?",
    "finder.all": "सभी आइटम",
    "finder.phones": "फोन",
    "finder.laptops": "लैपटॉप",
    "finder.batteries": "बैटरी",
    "finder.chargers": "चार्जर",
    "finder.cables": "केबल",
    "finder.earphones": "ईयरफोन",
    "finder.peripherals": "पेरिफेरल्स",
    "finder.filters": "फिल्टर",
    "finder.open_only": "केवल खुले बिन",
    "finder.not_full": "भरे नहीं",
    "finder.nearby": "5 किमी के भीतर",
    "finder.sort": "इसके अनुसार क्रमबद्ध करें",
    "finder.nearest": "निकटतम पहले",
    "finder.availability": "सबसे उपलब्ध",
    "finder.rating": "सर्वोच्च रेटिंग",
    "finder.nearby_bins": "आसपास के बिन",
    "finder.use_location": "मेरा स्थान उपयोग करें",
    "finder.map": "नक्शा",
    "finder.list": "सूची",
    "finder.loading": "बिन लोड हो रहे हैं...",
    "finder.distance": "दूर",
    "finder.open": "खुला",
    "finder.closed": "बंद",
    "finder.maintenance": "रखरखाव",
    "finder.fill_level": "भरण स्तर",
    "finder.accepted": "स्वीकृत आइटम",
    "finder.rating_label": "रेटिंग",
    "finder.get_directions": "दिशा निर्देश प्राप्त करें",
    "finder.scan_qr": "QR कोड स्कैन करें",

    // Scan Page
    "scan.title": "कचरा स्कैन करें",
    "scan.upload": "छवि अपलोड करें",
    "scan.or": "या",
    "scan.camera": "कैमरा का उपयोग करें",
    "scan.drag_drop": "यहां छवि खींचें और छोड़ें",
    "scan.analyze": "विश्लेषण कर रहे हैं...",
    "scan.detected": "पता चला आइटम",
    "scan.confidence": "आत्मविश्वास",
    "scan.value": "अनुमानित मूल्य",
    "scan.co2_impact": "पर्यावरणीय प्रभाव",
    "scan.co2_saved": "CO₂ समतुल्य बचाया गया",
    "scan.confirm": "पुष्टि करें और अंक अर्जित करें",
    "scan.verify": "मैन्युअल रूप से सत्यापित करें",

    // Profile
    "profile.title": "मेरी प्रोफाइल",
    "profile.stats": "आपके आंकड़े",
    "profile.points": "अंक",
    "profile.items": "आइटम",
    "profile.co2": "CO₂ बचाया गया",
    "profile.achievements": "उपलब्धियां",
    "profile.history": "रीसाइक्लिंग का इतिहास",
    "profile.rewards": "पुरस्कार",
    "profile.impact": "मेरा प्रभाव",
    "profile.total_points": "कुल अंक",
    "profile.redeem": "पुरस्कार रिडीम करें",

    // Leaderboard
    "leaderboard.title": "सामुदायिक लीडरबोर्ड",
    "leaderboard.subtitle": "हमारे वैश्विक रीसाइक्लिंग चैंपियन के साथ जुड़ें",
    "leaderboard.global": "वैश्विक रैंकिंग",
    "leaderboard.monthly": "मासिक चुनौती",
    "leaderboard.challenges": "सामुदायिक चुनौतियां",
    "leaderboard.rank": "रैंक",
    "leaderboard.user": "उपयोगकर्ता",
    "leaderboard.items": "रीसाइक्ल किए गए आइटम",
    "leaderboard.points_earned": "अर्जित अंक",
    "leaderboard.streak": "स्ट्रीक",
    "leaderboard.your_rank": "आपकी रैंक",
    "leaderboard.view_profile": "संपूर्ण प्रोफाइल देखें",

    // Common
    "common.loading": "लोड हो रहा है...",
    "common.error": "त्रुटि",
    "common.success": "सफल",
    "common.cancel": "रद्द करें",
    "common.submit": "जमा करें",
    "common.close": "बंद करें",
  },
};

// Set current language
let currentLanguage = localStorage.getItem("language") || "en";

// Get translation
function t(key) {
  return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

// Set language
function setLanguage(lang) {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem("language", lang);
    updatePageTranslations();

    // Update language switcher UI
    document.querySelectorAll(".language-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    document.querySelector(`[data-lang="${lang}"]`)?.classList.add("active");
  }
}

// Update all translations on page
function updatePageTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    element.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    element.placeholder = t(key);
  });
}

// Add language switcher to navbar
function addLanguageSwitcher() {
  const navActions = document.querySelector(".nav-actions");
  if (!navActions || document.querySelector(".language-switcher")) return;

  const switcher = document.createElement("div");
  switcher.className = "language-switcher";
  switcher.innerHTML = `
    <button class="language-btn active" data-lang="en" aria-label="English">EN</button>
    <button class="language-btn" data-lang="hi" aria-label="Hindi">HI</button>
  `;

  navActions.insertBefore(switcher, navActions.firstChild);

  document.querySelectorAll(".language-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Set active button
  document
    .querySelector(`[data-lang="${currentLanguage}"]`)
    ?.classList.add("active");
}

// Initialize translations
function initializeTranslations() {
  addLanguageSwitcher();
  updatePageTranslations();
}

// Run on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeTranslations);
} else {
  initializeTranslations();
}
