/**
 * Analytics & Real-Time Dashboard
 * Tracks statistics, CO2 reduction, and contribution metrics
 */

class AnalyticsDashboard {
  constructor() {
    this.stats = {
      totalItems: parseInt(localStorage.getItem("totalItems")) || 2847,
      totalUsers: parseInt(localStorage.getItem("totalUsers")) || 1247,
      totalCO2Saved: parseFloat(localStorage.getItem("totalCO2Saved")) || 45.2,
      totalValue: parseFloat(localStorage.getItem("totalValue")) || 524000,
      totalPoints: parseInt(localStorage.getItem("totalPoints")) || 524000,
      activeFacilities: 127,
      recyclingRate: 78.5,
      topContributors: [
        { name: "Aarav Singh", contribution: 450, icon: "👨‍💼" },
        { name: "Priya Sharma", contribution: 380, icon: "👩‍💼" },
        { name: "Rohit Patel", contribution: 320, icon: "👨‍🔬" },
        { name: "Neha Gupta", contribution: 290, icon: "👩‍🎓" },
        { name: "Arjun Verma", contribution: 270, icon: "👨‍🌾" },
      ],
    };

    this.dailyData = this.generateDailyData();
    this.wasteDistribution = {
      plastic: 35,
      metal: 25,
      glass: 15,
      organic: 15,
      electronics: 10,
    };

    this.loadStats();
  }

  generateDailyData() {
    const data = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      data.push({
        date: date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        items: Math.floor(Math.random() * 200) + 50,
        co2: (Math.random() * 3 + 1).toFixed(1),
      });
    }
    return data;
  }

  recordRecycling(items = 1, co2 = 0.15, value = 50, points = 100) {
    this.stats.totalItems += items;
    this.stats.totalCO2Saved += co2;
    this.stats.totalValue += value;
    this.stats.totalPoints += points;
    this.saveStats();

    achievementsManager.updateProgress("hundred_items", items);
    achievementsManager.updateProgress("thousand_items", items);
    achievementsManager.updateProgress("carbon_hero", co2 * 1000);
    achievementsManager.updateProgress("eco_warrior", co2 * 1000);
    achievementsManager.updateProgress("values_expert", value);
  }

  saveStats() {
    localStorage.setItem("totalItems", this.stats.totalItems);
    localStorage.setItem("totalUsers", this.stats.totalUsers);
    localStorage.setItem("totalCO2Saved", this.stats.totalCO2Saved);
    localStorage.setItem("totalValue", this.stats.totalValue);
    localStorage.setItem("totalPoints", this.stats.totalPoints);
  }

  loadStats() {
    const items = localStorage.getItem("totalItems");
    const users = localStorage.getItem("totalUsers");
    const co2 = localStorage.getItem("totalCO2Saved");
    const value = localStorage.getItem("totalValue");
    const points = localStorage.getItem("totalPoints");

    if (items) this.stats.totalItems = parseInt(items);
    if (users) this.stats.totalUsers = parseInt(users);
    if (co2) this.stats.totalCO2Saved = parseFloat(co2);
    if (value) this.stats.totalValue = parseFloat(value);
    if (points) this.stats.totalPoints = parseInt(points);
  }

  getStatistics() {
    return {
      ...this.stats,
      carEquivalent: (this.stats.totalCO2Saved / 4.6).toFixed(0),
      treesEquivalent: (this.stats.totalCO2Saved / 0.021).toFixed(0),
      averageItemValue: (this.stats.totalValue / this.stats.totalItems).toFixed(
        2,
      ),
    };
  }

  getDailyData() {
    return this.dailyData;
  }

  getWasteDistribution() {
    return this.wasteDistribution;
  }

  getContributionMap() {
    return {
      areas: [
        { name: "Downtown", contribution: 450, color: "#ff6b6b" },
        { name: "Suburbs", contribution: 380, color: "#4ecdc4" },
        { name: "Industrial", contribution: 320, color: "#45b7d1" },
        { name: "Residential", contribution: 290, color: "#96ceb4" },
        { name: "Commercial", contribution: 270, color: "#ffeaa7" },
      ],
    };
  }

  getMonthlyReport() {
    return {
      month: "February 2026",
      itemsCollected: 2847,
      co2Saved: 45.2,
      revenue: 524000,
      topWaste: "Plastic (35%)",
      bestFacility: "Central Bin Hub",
      growth: "+15%",
    };
  }

  exportToCSV() {
    const csv = [
      ["Date", "Items", "CO2 Saved (Tonnes)"],
      ...this.dailyData.map((d) => [d.date, d.items, d.co2]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "analytics-report.csv";
    a.click();
  }

  exportToPDF() {
    const stats = this.getStatistics();
    const report = `
SMART E-WASTE BIN SYSTEM - ANALYTICS REPORT
Generated: ${new Date().toLocaleDateString()}

SUMMARY STATISTICS
==================
Total Items Recycled: ${stats.totalItems}
Total Users: ${stats.totalUsers}
Total CO2 Saved: ${stats.totalCO2Saved} Tonnes
Total Value: ₹${stats.totalValue.toLocaleString()}
Total Points Earned: ${stats.totalPoints.toLocaleString()}

EQUIVALENTS
===========
Car Trips Prevented: ${stats.carEquivalent}
Trees Planted: ${stats.treesEquivalent}

MONTHLY PERFORMANCE
===================
Items This Month: 2847
CO2 Saved This Month: 45.2 Tonnes
Growth: +15%

WASTE DISTRIBUTION
==================
Plastic: 35%
Metal: 25%
Glass: 15%
Organic: 15%
Electronics: 10%
`;
    console.log(report);
    alert("PDF export - Check console for report");
  }
}

const analyticsDashboard = new AnalyticsDashboard();
