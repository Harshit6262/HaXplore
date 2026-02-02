/**
 * Advanced Map Features System
 * Heatmaps, time-based availability, route optimization
 */

class AdvancedMapFeatures {
  constructor() {
    this.heatmapData = [
      { lat: 28.6139, lng: 77.209, intensity: 95, label: "Downtown" },
      { lat: 28.5355, lng: 77.391, intensity: 78, label: "Suburbs East" },
      { lat: 28.7041, lng: 77.1025, intensity: 65, label: "North Delhi" },
      { lat: 28.5244, lng: 77.1855, intensity: 82, label: "South Delhi" },
      { lat: 28.6692, lng: 77.1092, intensity: 72, label: "West Delhi" },
    ];

    this.binsWithAvailability = [];
    this.routeHistory = [];
    this.optimizedRoutes = [];

    this.initializeBins();
    this.loadMapData();
  }

  initializeBins() {
    this.binsWithAvailability = [
      {
        id: 1,
        name: "Central Hub",
        lat: 28.6139,
        lng: 77.209,
        capacity: 85,
        type: ["plastic", "metal"],
        availability: { "08:00": 90, "12:00": 45, "18:00": 10, "22:00": 75 },
        busyHours: ["12:00-14:00", "18:00-20:00"],
        predictions: { "08:00": "free", "12:00": "moderate", "18:00": "full" },
      },
      {
        id: 2,
        name: "Green Earth",
        lat: 28.5355,
        lng: 77.391,
        capacity: 70,
        type: ["organic", "paper"],
        availability: { "08:00": 100, "12:00": 60, "18:00": 30, "22:00": 85 },
        busyHours: ["14:00-16:00", "19:00-21:00"],
        predictions: {
          "08:00": "free",
          "12:00": "moderate",
          "18:00": "moderate",
        },
      },
      {
        id: 3,
        name: "Downtown Center",
        lat: 28.7041,
        lng: 77.1025,
        capacity: 95,
        type: ["all"],
        availability: { "08:00": 100, "12:00": 50, "18:00": 20, "22:00": 80 },
        busyHours: ["12:30-14:00", "17:30-19:00"],
        predictions: { "08:00": "free", "12:00": "moderate", "18:00": "full" },
      },
    ];
  }

  loadMapData() {
    const saved = localStorage.getItem("mapData");
    if (saved) {
      const data = JSON.parse(saved);
      this.heatmapData = data.heatmapData || this.heatmapData;
      this.binsWithAvailability =
        data.binsWithAvailability || this.binsWithAvailability;
    }
  }

  saveMapData() {
    localStorage.setItem(
      "mapData",
      JSON.stringify({
        heatmapData: this.heatmapData,
        binsWithAvailability: this.binsWithAvailability,
      }),
    );
  }

  // Heatmap Methods
  getHeatmapData() {
    return this.heatmapData;
  }

  getHeatmapByArea(area) {
    return this.heatmapData.filter((h) => h.label.includes(area));
  }

  getHotspots(minIntensity = 80) {
    return this.heatmapData.filter((h) => h.intensity >= minIntensity);
  }

  // Time-based Availability
  getTimeBasedAvailability(binId) {
    const bin = this.binsWithAvailability.find((b) => b.id === binId);
    return bin ? bin.availability : null;
  }

  getPredictedAvailability(binId, time) {
    const bin = this.binsWithAvailability.find((b) => b.id === binId);
    if (bin && bin.predictions[time]) {
      return {
        bin: bin.name,
        time: time,
        prediction: bin.predictions[time],
        confidence: Math.floor(Math.random() * 30) + 70 + "%",
      };
    }
    return null;
  }

  isBinBusy(binId, time) {
    const bin = this.binsWithAvailability.find((b) => b.id === binId);
    if (bin) {
      return (
        bin.predictions[time] === "full" || bin.predictions[time] === "moderate"
      );
    }
    return false;
  }

  getBestTimeToVisit(binId) {
    const bin = this.binsWithAvailability.find((b) => b.id === binId);
    if (bin) {
      const times = Object.keys(bin.predictions);
      const bestTime = times.reduce((best, time) => {
        if (bin.predictions[time] === "free") return time;
        return best;
      });
      return bestTime || times[0];
    }
    return null;
  }

  // Route Optimization
  optimizeRoute(startLat, startLng, endLat, endLng, waypoints = []) {
    const route = {
      id: `route_${Date.now()}`,
      start: { lat: startLat, lng: startLng },
      end: { lat: endLat, lng: endLng },
      waypoints: waypoints,
      distance: this.calculateTotalDistance(startLat, startLng, endLat, endLng),
      estimatedTime: Math.floor(Math.random() * 30) + 10 + " minutes",
      steps: this.generateRouteSteps(startLat, startLng, endLat, endLng),
      alternativeRoutes: this.generateAlternativeRoutes(
        startLat,
        startLng,
        endLat,
        endLng,
      ),
      recommendations: this.getRouteRecommendations(),
    };

    this.routeHistory.push(route);
    this.saveMapData();
    return route;
  }

  generateRouteSteps(lat1, lng1, lat2, lng2) {
    return [
      { step: 1, instruction: "Head North", distance: 0.5 },
      { step: 2, instruction: "Turn Right at traffic light", distance: 0.3 },
      { step: 3, instruction: "Continue straight", distance: 0.8 },
      { step: 4, instruction: "Turn Left onto Main Street", distance: 0.6 },
      { step: 5, instruction: "Destination on the right", distance: 0.2 },
    ];
  }

  generateAlternativeRoutes(lat1, lng1, lat2, lng2) {
    return [
      { name: "Fastest Route", time: "12 mins", distance: 2.8 },
      { name: "Scenic Route", time: "18 mins", distance: 3.5 },
      { name: "Avoid Traffic", time: "14 mins", distance: 3.1 },
    ];
  }

  getRouteRecommendations() {
    return [
      "⚠️ Traffic congestion on Main Street",
      "🚴 Consider cycling - bike lane available",
      "🌡️ Carry water - high temperature today",
      "⏰ Best time to travel: 7-9 AM",
    ];
  }

  calculateTotalDistance(lat1, lng1, lat2, lng2) {
    // Haversine formula
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
  }

  getRouteHistory(limit = 10) {
    return this.routeHistory.slice(-limit).reverse();
  }

  saveRoute(route) {
    this.routeHistory.push({
      ...route,
      savedDate: new Date().toISOString(),
    });
    this.saveMapData();
  }

  // Get nearby bins with availability
  getNearbyBinsWithStatus(lat, lng, radius = 5) {
    return this.binsWithAvailability
      .map((bin) => ({
        ...bin,
        distance: this.calculateTotalDistance(lat, lng, bin.lat, bin.lng),
        currentStatus: bin.predictions["12:00"], // Default to noon
      }))
      .filter((bin) => bin.distance <= radius)
      .sort((a, b) => a.distance - b.distance);
  }

  // Historical data for trends
  getHistoricalTrends(binId, days = 7) {
    return {
      binId: binId,
      days: days,
      peakHours: ["12:00-14:00", "18:00-20:00"],
      lessPopularHours: ["6:00-8:00", "22:00-23:00"],
      trend: "Increasing capacity usage",
    };
  }

  getMapStats() {
    return {
      totalBins: this.binsWithAvailability.length,
      averageCapacity: (
        this.binsWithAvailability.reduce((sum, b) => sum + b.capacity, 0) /
        this.binsWithAvailability.length
      ).toFixed(1),
      hotspots: this.getHotspots().length,
      routesSaved: this.routeHistory.length,
    };
  }
}

const advancedMapFeatures = new AdvancedMapFeatures();
