// Mock Data for E-Waste Bins

// Waste Categories
const wasteCategories = {
  all: { name: "All Items", icon: "fa-recycle", color: "#10b981" },
  phone: { name: "Mobile Phones", icon: "fa-mobile-alt", color: "#3b82f6" },
  laptop: { name: "Laptops", icon: "fa-laptop", color: "#8b5cf6" },
  battery: { name: "Batteries", icon: "fa-battery-full", color: "#f59e0b" },
  charger: { name: "Chargers", icon: "fa-plug", color: "#ef4444" },
  cable: { name: "Cables", icon: "fa-ethernet", color: "#06b6d4" },
  earphone: { name: "Earphones", icon: "fa-headphones", color: "#ec4899" },
  peripheral: { name: "Peripherals", icon: "fa-keyboard", color: "#6366f1" },
};

// Mock E-Waste Bins Data
const ewasteBins = [
  {
    id: "bin001",
    name: "Central Mall Smart Bin",
    address: "123 Main Street, Downtown",
    latitude: 28.6139,
    longitude: 77.209,
    status: "open",
    fillLevel: 35,
    capacity: 100,
    accepts: ["phone", "laptop", "battery", "charger", "cable", "earphone"],
    rating: 4.8,
    lastMaintenance: "2026-01-25",
    openHours: "24/7",
    features: ["AI Detection", "QR Scanner", "Digital Receipt"],
  },
  {
    id: "bin002",
    name: "Tech Park Recycling Hub",
    address: "456 Innovation Drive, Tech District",
    latitude: 28.5355,
    longitude: 77.391,
    status: "open",
    fillLevel: 62,
    capacity: 150,
    accepts: [
      "phone",
      "laptop",
      "battery",
      "charger",
      "cable",
      "earphone",
      "peripheral",
    ],
    rating: 4.9,
    lastMaintenance: "2026-01-28",
    openHours: "06:00 AM - 10:00 PM",
    features: ["AI Detection", "QR Scanner", "Digital Receipt", "Express Drop"],
  },
  {
    id: "bin003",
    name: "Green Plaza E-Waste Center",
    address: "789 Eco Street, Green Zone",
    latitude: 28.7041,
    longitude: 77.1025,
    status: "open",
    fillLevel: 18,
    capacity: 120,
    accepts: ["phone", "battery", "charger", "cable", "earphone"],
    rating: 4.6,
    lastMaintenance: "2026-01-30",
    openHours: "08:00 AM - 08:00 PM",
    features: ["AI Detection", "QR Scanner", "Digital Receipt"],
  },
  {
    id: "bin004",
    name: "University Campus Bin",
    address: "321 Campus Road, University Area",
    latitude: 28.6469,
    longitude: 77.2167,
    status: "open",
    fillLevel: 88,
    capacity: 100,
    accepts: ["phone", "laptop", "charger", "cable", "earphone"],
    rating: 4.5,
    lastMaintenance: "2026-01-20",
    openHours: "24/7",
    features: ["AI Detection", "QR Scanner"],
  },
  {
    id: "bin005",
    name: "Metro Station Smart Bin",
    address: "Platform 2, Central Metro Station",
    latitude: 28.6289,
    longitude: 77.2065,
    status: "open",
    fillLevel: 45,
    capacity: 80,
    accepts: ["phone", "battery", "charger", "cable"],
    rating: 4.7,
    lastMaintenance: "2026-01-29",
    openHours: "05:00 AM - 11:00 PM",
    features: ["AI Detection", "Digital Receipt", "Express Drop"],
  },
  {
    id: "bin006",
    name: "Community Center Bin",
    address: "654 Community Plaza, Residential Area",
    latitude: 28.5742,
    longitude: 77.3223,
    status: "open",
    fillLevel: 25,
    capacity: 90,
    accepts: ["phone", "laptop", "battery", "charger", "cable", "peripheral"],
    rating: 4.4,
    lastMaintenance: "2026-01-26",
    openHours: "07:00 AM - 09:00 PM",
    features: ["AI Detection", "QR Scanner", "Digital Receipt"],
  },
  {
    id: "bin007",
    name: "Airport Terminal Bin",
    address: "Terminal 3, International Airport",
    latitude: 28.5562,
    longitude: 77.1,
    status: "open",
    fillLevel: 55,
    capacity: 200,
    accepts: [
      "phone",
      "laptop",
      "battery",
      "charger",
      "cable",
      "earphone",
      "peripheral",
    ],
    rating: 4.9,
    lastMaintenance: "2026-02-01",
    openHours: "24/7",
    features: [
      "AI Detection",
      "QR Scanner",
      "Digital Receipt",
      "Express Drop",
      "Multi-language",
    ],
  },
  {
    id: "bin008",
    name: "Shopping District Bin",
    address: "987 Retail Avenue, Shopping Zone",
    latitude: 28.6328,
    longitude: 77.2197,
    status: "maintenance",
    fillLevel: 95,
    capacity: 110,
    accepts: ["phone", "battery", "charger", "cable", "earphone"],
    rating: 4.3,
    lastMaintenance: "2026-01-15",
    openHours: "09:00 AM - 10:00 PM",
    features: ["AI Detection", "QR Scanner"],
  },
];

// Waste Item Values (in points)
const wasteItemValues = {
  phone: {
    smartphone: { min: 150, max: 500, co2: 15 },
    featurePhone: { min: 50, max: 150, co2: 8 },
    broken: { min: 30, max: 100, co2: 5 },
  },
  laptop: {
    working: { min: 300, max: 1000, co2: 50 },
    damaged: { min: 100, max: 400, co2: 30 },
    broken: { min: 50, max: 150, co2: 20 },
  },
  battery: {
    lithiumIon: { min: 20, max: 80, co2: 5 },
    alkaline: { min: 5, max: 20, co2: 2 },
  },
  charger: {
    laptop: { min: 30, max: 100, co2: 3 },
    phone: { min: 10, max: 40, co2: 2 },
  },
  cable: {
    usb: { min: 5, max: 20, co2: 1 },
    hdmi: { min: 10, max: 30, co2: 1.5 },
    power: { min: 15, max: 40, co2: 2 },
  },
  earphone: {
    wired: { min: 10, max: 50, co2: 2 },
    wireless: { min: 30, max: 150, co2: 4 },
  },
  peripheral: {
    keyboard: { min: 20, max: 100, co2: 5 },
    mouse: { min: 10, max: 50, co2: 3 },
    webcam: { min: 30, max: 120, co2: 4 },
  },
};

// Achievements
const achievements = [
  {
    id: "first_recycle",
    name: "First Steps",
    description: "Recycled your first e-waste item",
    icon: "fa-seedling",
    color: "#10b981",
    requirement: 1,
  },
  {
    id: "ten_items",
    name: "Getting Started",
    description: "Recycled 10 items",
    icon: "fa-star",
    color: "#f59e0b",
    requirement: 10,
  },
  {
    id: "fifty_items",
    name: "Eco Warrior",
    description: "Recycled 50 items",
    icon: "fa-award",
    color: "#3b82f6",
    requirement: 50,
  },
  {
    id: "hundred_items",
    name: "Green Champion",
    description: "Recycled 100 items",
    icon: "fa-trophy",
    color: "#8b5cf6",
    requirement: 100,
  },
  {
    id: "thousand_points",
    name: "Point Master",
    description: "Earned 1000 points",
    icon: "fa-gem",
    color: "#ec4899",
    requirement: 1000,
  },
  {
    id: "co2_saver",
    name: "CO₂ Saver",
    description: "Saved 100kg of CO₂",
    icon: "fa-wind",
    color: "#06b6d4",
    requirement: 100,
  },
  {
    id: "week_streak",
    name: "Weekly Warrior",
    description: "Recycled for 7 consecutive days",
    icon: "fa-fire",
    color: "#ef4444",
    requirement: 7,
  },
  {
    id: "refer_friend",
    name: "Community Builder",
    description: "Referred 5 friends",
    icon: "fa-users",
    color: "#6366f1",
    requirement: 5,
  },
];

// Rewards
const rewards = [
  {
    id: "reward001",
    name: "₹50 Amazon Voucher",
    description: "Get ₹50 off on Amazon",
    points: 500,
    category: "voucher",
    image: "https://via.placeholder.com/100x100?text=Amazon",
  },
  {
    id: "reward002",
    name: "₹100 Flipkart Voucher",
    description: "Get ₹100 off on Flipkart",
    points: 1000,
    category: "voucher",
    image: "https://via.placeholder.com/100x100?text=Flipkart",
  },
  {
    id: "reward003",
    name: "Eco-Friendly Water Bottle",
    description: "Reusable stainless steel bottle",
    points: 800,
    category: "product",
    image: "https://via.placeholder.com/100x100?text=Bottle",
  },
  {
    id: "reward004",
    name: "Bamboo Toothbrush Set",
    description: "Pack of 4 eco-friendly toothbrushes",
    points: 600,
    category: "product",
    image: "https://via.placeholder.com/100x100?text=Toothbrush",
  },
  {
    id: "reward005",
    name: "Plant a Tree",
    description: "We plant a tree in your name",
    points: 300,
    category: "impact",
    image: "https://via.placeholder.com/100x100?text=Tree",
  },
  {
    id: "reward006",
    name: "₹200 Swiggy Voucher",
    description: "Get ₹200 off on Swiggy",
    points: 1500,
    category: "voucher",
    image: "https://via.placeholder.com/100x100?text=Swiggy",
  },
];

// Educational Content
const educationalContent = [
  {
    id: "edu001",
    title: "Why E-Waste Recycling Matters",
    content:
      "Electronic waste contains valuable materials like gold, silver, and copper that can be recovered and reused. Proper recycling prevents toxic materials from polluting the environment.",
    category: "impact",
    readTime: 3,
  },
  {
    id: "edu002",
    title: "How to Prepare E-Waste for Recycling",
    content:
      "Before recycling: 1) Backup and wipe data, 2) Remove batteries, 3) Keep items dry, 4) Package fragile items carefully.",
    category: "guide",
    readTime: 2,
  },
  {
    id: "edu003",
    title: "The Journey of Your E-Waste",
    content:
      "After you recycle, items are sorted, dismantled, and processed. Materials are extracted and sent to manufacturers to create new products.",
    category: "process",
    readTime: 4,
  },
];

// Initialize default data if not exists
function initializeDefaultData() {
  if (!localStorage.getItem("ewasteBins")) {
    localStorage.setItem("ewasteBins", JSON.stringify(ewasteBins));
  }
  if (!localStorage.getItem("achievements")) {
    localStorage.setItem("achievements", JSON.stringify(achievements));
  }
  if (!localStorage.getItem("rewards")) {
    localStorage.setItem("rewards", JSON.stringify(rewards));
  }
}

// Call on load
initializeDefaultData();
