// ===== API INTEGRATION SIMULATION =====

// This module simulates third-party API integrations that would connect
// to real external services like weather, facility info, recycling centers, etc.

class APIIntegration {
  constructor() {
    this.cache = {};
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  // Simulate Weather API call
  async getWeatherData(lat, lng) {
    const cacheKey = `weather_${lat}_${lng}`;

    if (
      this.cache[cacheKey] &&
      Date.now() - this.cache[cacheKey].timestamp < this.cacheTimeout
    ) {
      return this.cache[cacheKey].data;
    }

    return new Promise((resolve) => {
      // Simulate API call delay
      setTimeout(() => {
        const weatherData = {
          location: { lat, lng },
          temperature: Math.round(Math.random() * 20 + 15), // 15-35°C
          condition: ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][
            Math.floor(Math.random() * 4)
          ],
          humidity: Math.floor(Math.random() * 40 + 40), // 40-80%
          wind: Math.floor(Math.random() * 15 + 5), // 5-20 km/h
          uvi: Math.floor(Math.random() * 8 + 2), // 2-10
          visibility: Math.floor(Math.random() * 5 + 5), // 5-10 km
          pressure: Math.floor(Math.random() * 20 + 1000), // 1000-1020 hPa
        };

        this.cache[cacheKey] = {
          data: weatherData,
          timestamp: Date.now(),
        };

        resolve(weatherData);
      }, 500);
    });
  }

  // Simulate Facility Information API
  async getFacilityInfo(binId) {
    const facilityData = {
      binId,
      name: `E-Waste Recycling Center ${binId}`,
      operator: "EcoWaste Network",
      certifications: ["ISO 14001", "R2 (Responsible Recycling)", "e-Stewards"],
      processingCapacity: Math.floor(Math.random() * 500 + 200) + " kg/day",
      dataDestruction: true,
      materialRecovery: ["Copper", "Aluminum", "Gold", "Cobalt", "Lithium"],
      contactInfo: {
        phone: "+91-" + Math.floor(Math.random() * 9000000000 + 1000000000),
        email: `facility${binId}@ecowaste.net`,
        hours: "Mon-Fri: 9 AM - 6 PM, Sat: 9 AM - 2 PM",
      },
      upcomingSchedule: [
        {
          date: new Date(Date.now() + 86400000).toLocaleDateString(),
          activity: "Collection",
          estimatedDuration: "2-3 hours",
        },
        {
          date: new Date(Date.now() + 86400000 * 2).toLocaleDateString(),
          activity: "Maintenance",
          estimatedDuration: "1 hour",
        },
      ],
    };

    return facilityData;
  }

  // Simulate Recycling Partner Directory
  async getRecyclingPartners(wasteType) {
    const partners = [
      {
        name: "GreenCircuit Electronics",
        rating: 4.8,
        reviews: 2345,
        specialization: ["Phones", "Laptops", "Tablets"],
        certifications: ["ISO 14001", "R2"],
        pricePerKg: 2.5,
        location: "Delhi, Mumbai",
      },
      {
        name: "Eco-Tech Recyclers",
        rating: 4.6,
        reviews: 1876,
        specialization: ["Batteries", "Chargers", "Cables"],
        certifications: ["e-Stewards"],
        pricePerKg: 1.8,
        location: "Bangalore, Pune",
      },
      {
        name: "Clean Tech Solutions",
        rating: 4.9,
        reviews: 3421,
        specialization: ["All Electronics"],
        certifications: ["ISO 14001", "R2", "e-Stewards"],
        pricePerKg: 3.2,
        location: "Pan-India Network",
      },
    ];

    return partners.filter((p) =>
      p.specialization.some(
        (spec) =>
          spec.toLowerCase().includes(wasteType.toLowerCase()) ||
          wasteType.toLowerCase() === "all",
      ),
    );
  }

  // Simulate Waste Value Estimation API
  async estimateWasteValue(itemType, condition, weight) {
    const valuePrices = {
      phone: { excellent: 800, good: 500, fair: 200 },
      laptop: { excellent: 3000, good: 1500, fair: 500 },
      battery: { excellent: 100, good: 60, fair: 30 },
      charger: { excellent: 150, good: 80, fair: 30 },
      cable: { excellent: 50, good: 30, fair: 10 },
      earphone: { excellent: 200, good: 100, fair: 40 },
      monitor: { excellent: 1500, good: 800, fair: 300 },
      keyboard: { excellent: 300, good: 150, fair: 50 },
    };

    const basePrice =
      valuePrices[itemType?.toLowerCase()]?.[condition?.toLowerCase()] || 100;
    const estimatedValue = basePrice * (weight || 0.5);

    return {
      itemType,
      condition,
      weight,
      basePrice,
      estimatedValue: Math.round(estimatedValue),
      currency: "INR",
      reliability: "85%",
    };
  }

  // Simulate Carbon Credits API
  async getCarbonCredits(wasteType, weight) {
    const carbonFootprint = {
      phone: 50, // kg CO2e per kg
      laptop: 45,
      battery: 30,
      charger: 8,
      cable: 10,
      earphone: 15,
      monitor: 40,
      keyboard: 12,
    };

    const co2Saved =
      (carbonFootprint[wasteType?.toLowerCase()] || 25) * (weight || 0.5);

    return {
      wasteType,
      weight,
      co2Saved: Math.round(co2Saved * 100) / 100,
      unit: "kg CO2e",
      equivalentTo: {
        treesPlanted: Math.round(co2Saved / 25),
        carMilesNotDriven: Math.round(co2Saved / 0.2),
        hoursOfTV: Math.round(co2Saved / 0.02),
      },
    };
  }

  // Simulate Nearby Facilities API
  async getNearbyFacilities(lat, lng, radius = 5) {
    const facilities = [
      {
        id: 1,
        name: "EcoWaste Hub - City Center",
        lat: lat + 0.02,
        lng: lng + 0.01,
        distance: 2.3,
        rating: 4.7,
      },
      {
        id: 2,
        name: "GreenCycle Station",
        lat: lat - 0.015,
        lng: lng + 0.025,
        distance: 3.1,
        rating: 4.5,
      },
      {
        id: 3,
        name: "Tech Waste Drop Point",
        lat: lat + 0.01,
        lng: lng - 0.02,
        distance: 2.8,
        rating: 4.8,
      },
      {
        id: 4,
        name: "Eco Depot",
        lat: lat - 0.025,
        lng: lng - 0.015,
        distance: 4.2,
        rating: 4.4,
      },
    ];

    return facilities.filter((f) => f.distance <= radius);
  }

  // Simulate Sustainability Report API
  async getSustainabilityReport() {
    return {
      reportDate: new Date().toLocaleDateString(),
      metrics: {
        totalWasteCollected: "45.2T",
        averageRecoveryRate: "89%",
        totalCO2Prevented: "127.8T",
        activeParticipants: 1247,
        partnersNetwork: 45,
      },
      trends: {
        monthlyGrowth: "+23%",
        recyclingRate: "92%",
        dataSecurityCompliance: "100%",
      },
      goals: [
        { goal: "Collect 100T e-waste by Dec 2026", progress: 45 },
        { goal: "Save 200T CO2 emissions", progress: 64 },
        { goal: "Partner with 100 facilities", progress: 45 },
        { goal: "Reach 5000 active users", progress: 25 },
      ],
    };
  }

  // Simulate Integration Status Check
  async checkIntegrationStatus() {
    return {
      weatherAPI: {
        status: "connected",
        latency: "120ms",
        lastUpdate: "2 mins ago",
      },
      facilityDatabase: {
        status: "connected",
        latency: "95ms",
        lastUpdate: "5 mins ago",
      },
      carbonTracker: {
        status: "connected",
        latency: "150ms",
        lastUpdate: "1 min ago",
      },
      valuationEngine: {
        status: "connected",
        latency: "110ms",
        lastUpdate: "1 min ago",
      },
      partnerNetwork: {
        status: "connected",
        latency: "200ms",
        lastUpdate: "10 mins ago",
      },
      userAnalytics: {
        status: "connected",
        latency: "80ms",
        lastUpdate: "Real-time",
      },
      overallStatus: "All Systems Operational",
    };
  }
}

// Create global API instance
const apiIntegration = new APIIntegration();

// Expose methods globally
window.apiIntegration = apiIntegration;

// Example usage function
async function demonstrateAPIIntegration() {
  console.log("=== EcoWaste API Integration Demo ===\n");

  // Get weather
  const weather = await apiIntegration.getWeatherData(28.6139, 77.209);
  console.log("Weather Data:", weather);

  // Get facility info
  const facility = await apiIntegration.getFacilityInfo(1);
  console.log("Facility Info:", facility);

  // Get recycling partners
  const partners = await apiIntegration.getRecyclingPartners("phone");
  console.log("Recycling Partners:", partners);

  // Estimate waste value
  const value = await apiIntegration.estimateWasteValue("phone", "good", 0.15);
  console.log("Waste Value:", value);

  // Get carbon credits
  const carbon = await apiIntegration.getCarbonCredits("phone", 0.15);
  console.log("Carbon Impact:", carbon);

  // Get nearby facilities
  const nearby = await apiIntegration.getNearbyFacilities(28.6139, 77.209);
  console.log("Nearby Facilities:", nearby);

  // Get sustainability report
  const report = await apiIntegration.getSustainabilityReport();
  console.log("Sustainability Report:", report);

  // Check integration status
  const status = await apiIntegration.checkIntegrationStatus();
  console.log("API Status:", status);
}

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = { APIIntegration, apiIntegration };
}
