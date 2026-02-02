/**
 * Advanced Search & Filtering System
 * Filters and searches waste facilities with advanced options
 */

class AdvancedSearch {
  constructor() {
    this.facilities = [
      {
        id: 1,
        name: "Central Bin Hub",
        distance: 0.5,
        capacity: 85,
        type: ["plastic", "metal", "glass"],
        rating: 4.8,
        image: "🗑️",
      },
      {
        id: 2,
        name: "Green Earth Facility",
        distance: 1.2,
        capacity: 70,
        type: ["organic", "paper", "cardboard"],
        rating: 4.6,
        image: "🌱",
      },
      {
        id: 3,
        name: "Eco Center Downtown",
        distance: 2.1,
        capacity: 50,
        type: ["electronics", "metal", "plastic"],
        rating: 4.9,
        image: "⚙️",
      },
      {
        id: 4,
        name: "Community Recycling",
        distance: 0.8,
        capacity: 95,
        type: ["all"],
        rating: 4.5,
        image: "👥",
      },
      {
        id: 5,
        name: "Tech Waste Solutions",
        distance: 3.5,
        capacity: 30,
        type: ["electronics", "metal"],
        rating: 4.7,
        image: "💻",
      },
      {
        id: 6,
        name: "Garden Composting",
        distance: 1.5,
        capacity: 60,
        type: ["organic", "paper"],
        rating: 4.4,
        image: "🌿",
      },
    ];

    this.savedFacilities = [];
    this.loadSavedFacilities();
  }

  search(query) {
    return this.facilities.filter((f) =>
      f.name.toLowerCase().includes(query.toLowerCase()),
    );
  }

  filterByDistance(maxDistance) {
    return this.facilities.filter((f) => f.distance <= maxDistance);
  }

  filterByCapacity(minCapacity) {
    return this.facilities.filter((f) => f.capacity >= minCapacity);
  }

  filterByWasteType(wasteType) {
    return this.facilities.filter(
      (f) => f.type.includes("all") || f.type.includes(wasteType),
    );
  }

  filterByRating(minRating) {
    return this.facilities.filter((f) => f.rating >= minRating);
  }

  advancedFilter(options = {}) {
    let results = [...this.facilities];

    if (options.distance) {
      results = results.filter((f) => f.distance <= options.distance);
    }

    if (options.capacity) {
      results = results.filter((f) => f.capacity >= options.capacity);
    }

    if (options.wasteType) {
      results = results.filter(
        (f) => f.type.includes("all") || f.type.includes(options.wasteType),
      );
    }

    if (options.rating) {
      results = results.filter((f) => f.rating >= options.rating);
    }

    if (options.sort === "distance") {
      results.sort((a, b) => a.distance - b.distance);
    } else if (options.sort === "rating") {
      results.sort((a, b) => b.rating - a.rating);
    } else if (options.sort === "capacity") {
      results.sort((a, b) => b.capacity - a.capacity);
    }

    return results;
  }

  saveFacility(facilityId) {
    if (!this.savedFacilities.includes(facilityId)) {
      this.savedFacilities.push(facilityId);
      this.persistSavedFacilities();
      return true;
    }
    return false;
  }

  removeSavedFacility(facilityId) {
    this.savedFacilities = this.savedFacilities.filter(
      (id) => id !== facilityId,
    );
    this.persistSavedFacilities();
  }

  isSaved(facilityId) {
    return this.savedFacilities.includes(facilityId);
  }

  getSavedFacilities() {
    return this.facilities.filter((f) => this.savedFacilities.includes(f.id));
  }

  persistSavedFacilities() {
    localStorage.setItem(
      "savedFacilities",
      JSON.stringify(this.savedFacilities),
    );
  }

  loadSavedFacilities() {
    const saved = localStorage.getItem("savedFacilities");
    if (saved) {
      this.savedFacilities = JSON.parse(saved);
    }
  }

  getRecentSearches() {
    const searches = localStorage.getItem("recentSearches") || "[]";
    return JSON.parse(searches);
  }

  addToRecentSearches(query) {
    let searches = this.getRecentSearches();
    searches = [query, ...searches.filter((s) => s !== query)].slice(0, 10);
    localStorage.setItem("recentSearches", JSON.stringify(searches));
  }

  clearRecentSearches() {
    localStorage.removeItem("recentSearches");
  }

  getAllFacilities() {
    return this.facilities;
  }
}

const advancedSearch = new AdvancedSearch();
