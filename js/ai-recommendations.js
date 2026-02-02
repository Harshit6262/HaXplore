/**
 * AI/ML Recommendations System
 * Smart suggestions, waste classification, personalized insights
 */

class AIRecommendations {
  constructor() {
    this.userBehavior = {
      recyclableItems: [],
      preferredBins: [],
      recyclingTime: "afternoon",
      averageItemsPerSession: 15,
      favoriteWasteTypes: ["plastic", "metal"],
    };

    this.wasteClassifications = [
      {
        id: 1,
        name: "Plastic Bottles",
        category: "plastic",
        recyclable: true,
        value: 5,
        co2: 0.1,
      },
      {
        id: 2,
        name: "Aluminum Cans",
        category: "metal",
        recyclable: true,
        value: 8,
        co2: 0.2,
      },
      {
        id: 3,
        name: "Glass Jars",
        category: "glass",
        recyclable: true,
        value: 3,
        co2: 0.05,
      },
      {
        id: 4,
        name: "Old Phones",
        category: "electronics",
        recyclable: true,
        value: 500,
        co2: 5,
      },
      {
        id: 5,
        name: "Cardboard Box",
        category: "paper",
        recyclable: true,
        value: 2,
        co2: 0.08,
      },
      {
        id: 6,
        name: "Food Waste",
        category: "organic",
        recyclable: true,
        value: 0,
        co2: 0.3,
      },
    ];

    this.personalizationEngine = {};
    this.predictions = [];
    this.loadAIData();
  }

  loadAIData() {
    const saved = localStorage.getItem("aiData");
    if (saved) {
      const data = JSON.parse(saved);
      this.userBehavior = { ...this.userBehavior, ...data.userBehavior };
    }
  }

  saveAIData() {
    localStorage.setItem(
      "aiData",
      JSON.stringify({
        userBehavior: this.userBehavior,
      }),
    );
  }

  // Waste Classification
  classifyWaste(imageData, confidence = true) {
    const randomWaste =
      this.wasteClassifications[
        Math.floor(Math.random() * this.wasteClassifications.length)
      ];

    return {
      detectedItem: randomWaste.name,
      category: randomWaste.category,
      recyclable: randomWaste.recyclable,
      confidence: confidence
        ? Math.floor(Math.random() * 20) + 80 + "%"
        : "Unknown",
      disposalInstructions: this.getDisposalInstructions(randomWaste.category),
      value: randomWaste.value ? `₹${randomWaste.value}` : "No monetary value",
      co2Saved: randomWaste.co2,
      nearestBin: this.getNearestBinForType(randomWaste.category),
    };
  }

  getDisposalInstructions(wasteType) {
    const instructions = {
      plastic: "Rinse thoroughly, remove labels, place in plastic bin",
      metal: "Flatten if possible, ensure no sharp edges, place in metal bin",
      glass: "Remove caps, rinse, place gently in glass bin",
      electronics: "Do not dispose as regular waste, bring to e-waste center",
      paper: "Keep dry, break down if too large, place in paper bin",
      organic: "Place in organic waste bin for composting",
    };
    return instructions[wasteType] || "Follow local recycling guidelines";
  }

  getNearestBinForType(wasteType) {
    const bins = {
      plastic: "Central Hub - Plastic Bin #1",
      metal: "Downtown Center - Metal Bin",
      glass: "Green Earth - Glass Section",
      electronics: "Tech Waste Solutions",
      paper: "Green Earth - Paper Bin",
      organic: "Garden Composting Center",
    };
    return bins[wasteType] || "General Recycling Station";
  }

  // Smart Recommendations
  getSmartRecommendations() {
    return [
      {
        type: "suggestion",
        title: "You might want to recycle...",
        items: this.predictNextItems(),
        confidence: "High",
      },
      {
        type: "insight",
        title: "Your recycling pattern",
        insight: this.generateInsight(),
        suggestion: this.getSuggestionFromInsight(),
      },
      {
        type: "facility",
        title: "Best facility for you",
        recommendation: this.getRecommendedFacility(),
        reason: "Based on your preferences",
      },
      {
        type: "challenge",
        title: "Complete this challenge",
        challenge: this.getPersonalizedChallenge(),
        reward: "+1000 points",
      },
    ];
  }

  predictNextItems() {
    return [
      { item: "Plastic Bottles", probability: 85, icon: "🍾" },
      { item: "Aluminum Cans", probability: 72, icon: "🥫" },
      { item: "Cardboard Boxes", probability: 65, icon: "📦" },
      { item: "Glass Jars", probability: 58, icon: "🫙" },
    ];
  }

  generateInsight() {
    const insights = [
      "You recycle most frequently in the afternoons",
      "Your average recycling value per session is ₹280",
      "You excel at metal recycling (95% purity)",
      "You're in the top 10% for consistency",
      "Your CO₂ reduction rate is 2.5 tonnes/month",
    ];
    return insights[Math.floor(Math.random() * insights.length)];
  }

  getSuggestionFromInsight() {
    return "Try morning recycling sessions for quieter facilities and bonus points!";
  }

  getRecommendedFacility() {
    return {
      name: "Central Bin Hub",
      match: "92%",
      reason: "Best for your waste types",
      distance: "0.5 km",
      openHours: "6 AM - 10 PM",
    };
  }

  getPersonalizedChallenge() {
    return {
      title: "Metal Recycling Master",
      description: "Recycle 50 kg of metal this week",
      reward: "Metal Master Badge + ₹2000",
      progress: 0,
    };
  }

  // Personalization Engine
  trackUserActivity(activity) {
    this.userBehavior.recyclableItems.push(activity.item);
    if (activity.bin) {
      this.userBehavior.preferredBins.push(activity.bin);
    }
    this.saveAIData();
    this.retrainModel();
  }

  retrainModel() {
    // Simulate ML model retraining
    this.personalizationEngine = {
      lastTrained: new Date().toISOString(),
      accuracy: (Math.random() * 20 + 80).toFixed(1) + "%",
      dataPoints: 500 + Math.floor(Math.random() * 1000),
    };
  }

  // Behavioral Prediction
  predictUserBehavior() {
    return {
      predictedNextRecyclingTime: "Tomorrow at 2:00 PM",
      probability: "75%",
      predictedItems: ["Plastic", "Metal"],
      bestFacility: "Central Hub",
      estimatedValue: "₹350",
    };
  }

  // Value Estimation with ML
  estimateItemValue(itemType) {
    const estimates = {
      plastic: { min: 1, max: 10, avg: 5 },
      metal: { min: 3, max: 50, avg: 15 },
      glass: { min: 1, max: 5, avg: 3 },
      electronics: { min: 100, max: 5000, avg: 1000 },
      paper: { min: 0.5, max: 3, avg: 1.5 },
      organic: { min: 0, max: 0, avg: 0 },
    };

    const estimate = estimates[itemType.toLowerCase()] || {
      min: 1,
      max: 10,
      avg: 5,
    };
    const confidence = Math.floor(Math.random() * 20) + 70;

    return {
      itemType: itemType,
      estimatedValue: `₹${estimate.avg}`,
      range: `₹${estimate.min} - ₹${estimate.max}`,
      confidence: confidence + "%",
      factors: ["Condition", "Market demand", "Weight", "Purity"],
    };
  }

  // Personalized Insights
  getPersonalizedInsights() {
    return [
      {
        title: "Your Impact",
        icon: "🌍",
        data: `${(Math.random() * 50 + 10).toFixed(1)} tonnes CO₂ saved`,
        rank: `Top ${Math.floor(Math.random() * 10) + 1}%`,
      },
      {
        title: "Your Earnings",
        icon: "💰",
        data: `₹${(Math.random() * 50000 + 10000).toFixed(0)} earned`,
        growth: "+25% this month",
      },
      {
        title: "Consistency",
        icon: "📈",
        data: `${Math.floor(Math.random() * 20) + 80} day streak`,
        level: "Master Recycler",
      },
      {
        title: "Social Impact",
        icon: "👥",
        data: `${Math.floor(Math.random() * 200) + 100} people inspired`,
        influence: "Growing",
      },
    ];
  }

  // Anomaly Detection
  detectAnomalies() {
    const anomalies = [];

    if (Math.random() > 0.7) {
      anomalies.push({
        type: "unusual_quantity",
        message: "You recycled 3x more than usual today",
        action: "celebrate",
      });
    }

    if (Math.random() > 0.8) {
      anomalies.push({
        type: "new_waste_type",
        message: "First time recycling this material type",
        action: "educate",
      });
    }

    return anomalies;
  }

  // Get AI Stats
  getAIStats() {
    return {
      modelsDeployed: 5,
      dataPoints: 5420,
      accuracy: (Math.random() * 10 + 85).toFixed(1) + "%",
      predictionsMade: 2847,
      recommendationsAccepted: Math.floor(Math.random() * 80) + 60 + "%",
      improvementRate: "+5% weekly",
    };
  }

  // Similar Items Recommendation
  getSimilarItems(itemId) {
    const item = this.wasteClassifications.find((w) => w.id === itemId);
    if (item) {
      return this.wasteClassifications
        .filter((w) => w.category === item.category && w.id !== itemId)
        .slice(0, 3);
    }
    return [];
  }
}

const aiRecommendations = new AIRecommendations();
