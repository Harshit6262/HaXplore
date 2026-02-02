// Bin Finder JavaScript
let map;
let markers = [];
let userMarker = null;
let userLocation = { lat: 28.6139, lng: 77.209 }; // Default: Delhi
let selectedWasteType = "all";
let filteredBins = [];

function getBinStatusLabel(status) {
  if (status === "open") {
    return "Open";
  }
  if (status === "maintenance") {
    return "Maintenance";
  }
  return "Closed";
}

function getFillEta(fillLevel) {
  if (fillLevel >= 95) return "Full anytime";
  if (fillLevel >= 80) return "Full in 2-4 hrs";
  if (fillLevel >= 60) return "Full in 6-10 hrs";
  if (fillLevel >= 40) return "Full in 12-18 hrs";
  return "Full in 1-2 days";
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initializeMap();
  setupEventListeners();
  loadUserLocation();
  updateBinList();
});

// Initialize Leaflet Map
function initializeMap() {
  map = L.map("map").setView([userLocation.lat, userLocation.lng], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 19,
  }).addTo(map);

  // Add user location marker
  userMarker = L.marker([userLocation.lat, userLocation.lng], {
    icon: L.divIcon({
      className: "user-location-marker",
      html: '<div style="background: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
      iconSize: [20, 20],
    }),
  })
    .addTo(map)
    .bindPopup("<b>Your Location</b>");
}

// Setup Event Listeners
function setupEventListeners() {
  // Waste type buttons
  document.querySelectorAll(".waste-type-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".waste-type-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedWasteType = btn.dataset.type;
      updateBinList();
    });
  });

  // Filters
  document
    .getElementById("filterOpen")
    .addEventListener("change", updateBinList);
  document
    .getElementById("filterNotFull")
    .addEventListener("change", updateBinList);
  document
    .getElementById("filterNearby")
    .addEventListener("change", updateBinList);
  document.getElementById("sortBy").addEventListener("change", updateBinList);

  // Use my location button
  document
    .getElementById("useMyLocation")
    .addEventListener("click", getUserLocation);

  // View toggle
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".toggle-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const view = btn.dataset.view;
      const container = document.querySelector(".bin-finder-container");
      if (container) {
        container.setAttribute("data-view", view);
      }

      if (view === "map" && map) {
        setTimeout(() => map.invalidateSize(), 200);
      }
    });
  });
}

// Get user's current location
function getUserLocation() {
  if (navigator.geolocation) {
    showLoading();
    navigator.geolocation.getCurrentPosition(
      (position) => {
        userLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        localStorage.setItem("userLocation", JSON.stringify(userLocation));
        map.setView([userLocation.lat, userLocation.lng], 13);
        if (userMarker) {
          userMarker.setLatLng([userLocation.lat, userLocation.lng]);
        }
        updateBinList();
        hideLoading();
        showNotification("Location updated successfully!", "success");
      },
      (error) => {
        hideLoading();
        showNotification(
          "Unable to get your location. Using default location.",
          "error",
        );
      },
    );
  } else {
    showNotification("Geolocation is not supported by your browser", "error");
  }
}

// Load saved user location
function loadUserLocation() {
  const saved = localStorage.getItem("userLocation");
  if (saved) {
    userLocation = JSON.parse(saved);
    map.setView([userLocation.lat, userLocation.lng], 13);
    if (userMarker) {
      userMarker.setLatLng([userLocation.lat, userLocation.lng]);
    }
  } else {
    getUserLocation();
  }
}

// Filter and update bin list
function updateBinList() {
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const filterOpen = document.getElementById("filterOpen").checked;
  const filterNotFull = document.getElementById("filterNotFull").checked;
  const filterNearby = document.getElementById("filterNearby").checked;
  const sortBy = document.getElementById("sortBy").value;

  // Filter bins
  filteredBins = bins.filter((bin) => {
    // Waste type filter
    if (
      selectedWasteType !== "all" &&
      !bin.accepts.includes(selectedWasteType)
    ) {
      return false;
    }

    // Status filter
    if (filterOpen && bin.status !== "open") {
      return false;
    }

    // Fill level filter
    if (filterNotFull && bin.fillLevel >= 90) {
      return false;
    }

    // Distance filter
    if (filterNearby) {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        bin.latitude,
        bin.longitude,
      );
      if (distance > 5) {
        return false;
      }
    }

    return true;
  });

  // Calculate distances
  filteredBins = filteredBins.map((bin) => ({
    ...bin,
    distance: calculateDistance(
      userLocation.lat,
      userLocation.lng,
      bin.latitude,
      bin.longitude,
    ),
  }));

  // Sort bins
  if (sortBy === "distance") {
    filteredBins.sort((a, b) => a.distance - b.distance);
  } else if (sortBy === "availability") {
    filteredBins.sort((a, b) => a.fillLevel - b.fillLevel);
  } else if (sortBy === "rating") {
    filteredBins.sort((a, b) => b.rating - a.rating);
  }

  // Update UI
  renderBinList();
  updateMapMarkers();
}

// Render bin list
function renderBinList() {
  const container = document.getElementById("binListContainer");
  const countEl = document.getElementById("binCount");

  countEl.textContent = `(${filteredBins.length})`;

  if (filteredBins.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>No bins found matching your criteria</p>
            </div>
        `;
    return;
  }

  container.innerHTML = filteredBins
    .map(
      (bin) => `
        <div class="bin-card" onclick="showBinDetails('${bin.id}')">
            <div class="bin-card-header">
                <div>
                    <div class="bin-card-title">${bin.name}</div>
                    <div class="bin-card-address">${bin.address}</div>
                </div>
                <div class="bin-card-distance">${bin.distance.toFixed(1)} km</div>
            </div>
            <div class="bin-card-status">
              <span class="status-badge ${bin.status}">
                    <i class="fas fa-circle"></i>
                    ${getBinStatusLabel(bin.status)}
                </span>
                <div class="fill-indicator">
                    <div class="fill-bar">
                        <div class="fill-progress ${bin.fillLevel < 50 ? "low" : bin.fillLevel < 80 ? "medium" : "high"}" 
                             style="width: ${bin.fillLevel}%"></div>
                    </div>
                    <span>${bin.fillLevel}%</span>
                </div>
            </div>
            <div class="bin-card-footer">
                ${bin.accepts
                  .slice(0, 3)
                  .map(
                    (type) => `
                    <span class="accepts-badge">
                        <i class="${wasteCategories[type].icon} fas"></i>
                        ${wasteCategories[type].name}
                    </span>
                `,
                  )
                  .join("")}
                ${bin.accepts.length > 3 ? `<span class="accepts-badge">+${bin.accepts.length - 3} more</span>` : ""}
                <span class="eta-chip"><i class="fas fa-clock"></i> ${getFillEta(bin.fillLevel)}</span>
            </div>
            <div class="bin-card-actions">
                <button class="btn btn-primary btn-small" onclick="event.stopPropagation(); navigateToBin(${bin.latitude}, ${bin.longitude})">
                    <i class="fas fa-directions"></i> Directions
                </button>
                <button class="btn btn-outline btn-small" onclick="event.stopPropagation(); showBinDetails('${bin.id}')">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
    `,
    )
    .join("");
}

// Update map markers
function updateMapMarkers() {
  // Clear existing markers
  markers.forEach((marker) => map.removeLayer(marker));
  markers = [];

  // Add new markers
  filteredBins.forEach((bin) => {
    const icon = L.divIcon({
      className: "custom-marker",
      html: `
                <div style="
                    background: ${bin.status === "open" ? "#10b981" : "#ef4444"};
                    color: white;
                    width: 40px;
                    height: 40px;
                    border-radius: 50% 50% 50% 0;
                    transform: rotate(-45deg);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 3px solid white;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                ">
                    <i class="fas fa-recycle" style="transform: rotate(45deg); font-size: 1.2rem;"></i>
                </div>
            `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
    });

    const marker = L.marker([bin.latitude, bin.longitude], { icon }).addTo(map)
      .bindPopup(`
                <div class="custom-popup">
                    <div class="popup-title">${bin.name}</div>
                    <div class="popup-distance">${bin.distance.toFixed(1)} km away</div>
                    <div class="popup-address">${bin.address}</div>
                    <div class="popup-status">
                        <span class="status-badge ${bin.status}">
                            <i class="fas fa-circle"></i>
                        ${getBinStatusLabel(bin.status)}
                        </span>
                        <span class="status-badge">
                            <i class="fas fa-inbox"></i>
                            ${bin.fillLevel}% Full
                        </span>
                      <span class="eta-chip"><i class="fas fa-clock"></i> ${getFillEta(bin.fillLevel)}</span>
                    </div>
                    <div class="popup-actions">
                        <button class="btn btn-primary btn-small" onclick="navigateToBin(${bin.latitude}, ${bin.longitude})">
                            <i class="fas fa-directions"></i> Navigate
                        </button>
                        <button class="btn btn-outline btn-small" onclick="showBinDetails('${bin.id}')">
                            Details
                        </button>
                    </div>
                </div>
            `);

    markers.push(marker);
  });

  // Fit bounds if bins exist
  if (filteredBins.length > 0) {
    const bounds = L.latLngBounds(
      filteredBins.map((bin) => [bin.latitude, bin.longitude]),
    );
    bounds.extend([userLocation.lat, userLocation.lng]);
    map.fitBounds(bounds, { padding: [50, 50] });
  }
}

// Show bin details modal
function showBinDetails(binId) {
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const bin = bins.find((b) => b.id === binId);

  if (!bin) return;

  const distance = calculateDistance(
    userLocation.lat,
    userLocation.lng,
    bin.latitude,
    bin.longitude,
  );

  const modal = document.getElementById("binDetailsModal");
  const content = document.getElementById("binDetailsContent");

  content.innerHTML = `
        <div class="bin-details">
            <div class="bin-details-header">
                <h2 class="bin-details-title">${bin.name}</h2>
                <p class="bin-details-subtitle">${bin.address}</p>
            </div>
            
            <div class="bin-details-section">
                <h3><i class="fas fa-info-circle"></i> Basic Information</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">Distance</span>
                        <span class="info-value">${distance.toFixed(1)} km away</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Status</span>
                        <span class="info-value status-badge ${bin.status}">
                            <i class="fas fa-circle"></i>
                            ${getBinStatusLabel(bin.status)}
                        </span>
                <div class="info-item">
                  <span class="info-label">ETA to Full</span>
                  <span class="info-value">${getFillEta(bin.fillLevel)}</span>
                </div>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Fill Level</span>
                        <span class="info-value">${bin.fillLevel}% (${bin.capacity - Math.floor((bin.capacity * bin.fillLevel) / 100)} items available)</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Rating</span>
                        <span class="info-value">
                            <i class="fas fa-star" style="color: #f59e0b;"></i>
                            ${bin.rating}/5.0
                        </span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Open Hours</span>
                        <span class="info-value">${bin.openHours}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Last Maintenance</span>
                        <span class="info-value">${formatDate(bin.lastMaintenance)}</span>
                    </div>
                </div>
            </div>
            
            <div class="bin-details-section">
                <h3><i class="fas fa-check-circle"></i> Accepted Items</h3>
                <div class="accepts-list">
                    ${bin.accepts
                      .map(
                        (type) => `
                        <span class="accepts-badge">
                            <i class="${wasteCategories[type].icon} fas"></i>
                            ${wasteCategories[type].name}
                        </span>
                    `,
                      )
                      .join("")}
                </div>
            </div>
            
            <div class="bin-details-section">
                <h3><i class="fas fa-star"></i> Features</h3>
                <div class="accepts-list">
                    ${bin.features
                      .map(
                        (feature) => `
                        <span class="accepts-badge">
                            <i class="fas fa-check"></i>
                            ${feature}
                        </span>
                    `,
                      )
                      .join("")}
                </div>
            </div>
            
            <div class="details-actions">
                <button class="btn btn-primary" onclick="navigateToBin(${bin.latitude}, ${bin.longitude})">
                    <i class="fas fa-directions"></i>
                    Get Directions
                </button>
                <button class="btn btn-secondary" onclick="location.href='scan.html?binId=${bin.id}'">
                    <i class="fas fa-qrcode"></i>
                    Scan QR Code
                </button>
            </div>
        </div>
    `;

  modal.classList.add("active");
}

// Close bin details modal
function closeBinModal() {
  const modal = document.getElementById("binDetailsModal");
  modal.classList.remove("active");
}

// Navigate to bin
function navigateToBin(lat, lng) {
  // Open native navigation
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  // Also show step-by-step guidance
  showNavigationSteps(userLocation.lat, userLocation.lng, lat, lng);

  window.open(url, "_blank");
}

// Show step-by-step navigation
function showNavigationSteps(startLat, startLng, endLat, endLng) {
  const distance = calculateDistance(startLat, startLng, endLat, endLng);

  // Generate mock navigation steps
  const steps = generateNavigationSteps(
    startLat,
    startLng,
    endLat,
    endLng,
    distance,
  );

  const modal = document.getElementById("navigationModal");
  const container = document.getElementById("navigationContent");

  let stepsHTML = `
    <div class="navigation-header">
      <h2><i class="fas fa-directions"></i> Directions to Bin</h2>
      <div class="navigation-summary">
        <span class="nav-distance"><i class="fas fa-map-marker-alt"></i> ${distance.toFixed(2)} km away</span>
        <span class="nav-time"><i class="fas fa-clock"></i> ~${Math.ceil(distance * 1.5)} mins by car</span>
      </div>
    </div>
    <div class="navigation-steps">
  `;

  steps.forEach((step, index) => {
    stepsHTML += `
      <div class="navigation-step">
        <div class="step-number">${index + 1}</div>
        <div class="step-content">
          <h4>${step.instruction}</h4>
          <p>${step.distance}</p>
          <small>${step.direction}</small>
        </div>
        <div class="step-icon">
          <i class="fas fa-${step.icon}"></i>
        </div>
      </div>
    `;
  });

  stepsHTML += `
    </div>
    <div class="navigation-footer">
      <p><i class="fas fa-info-circle"></i> Follow these steps to reach the nearest e-waste bin</p>
      <button class="btn btn-primary" onclick="speakDirections()" style="margin-top: 1rem;">
        <i class="fas fa-volume-up"></i> Listen to Directions
      </button>
    </div>
  `;

  container.innerHTML = stepsHTML;
  modal.classList.add("active");
}

// Generate mock navigation steps
function generateNavigationSteps(
  startLat,
  startLng,
  endLat,
  endLng,
  totalDistance,
) {
  const directions = [
    { heading: "North", icon: "arrow-up" },
    { heading: "Northeast", icon: "arrow-up" },
    { heading: "East", icon: "arrow-right" },
    { heading: "Southeast", icon: "arrow-down" },
    { heading: "South", icon: "arrow-down" },
    { heading: "Southwest", icon: "arrow-down" },
    { heading: "West", icon: "arrow-left" },
    { heading: "Northwest", icon: "arrow-up" },
  ];

  const instructions = [
    "Head towards the nearest main road",
    "Continue straight for the next segment",
    "Turn right at the next intersection",
    "Turn left onto the main avenue",
    "Continue for a short distance",
    "Your destination is on the right side",
  ];

  const steps = [];
  let remainingDistance = totalDistance;

  for (let i = 0; i < Math.min(5, instructions.length); i++) {
    const stepDistance = remainingDistance / (instructions.length - i);
    const direction = directions[Math.floor(Math.random() * directions.length)];

    steps.push({
      instruction: instructions[i],
      distance: `${stepDistance.toFixed(1)} km`,
      direction: direction.heading,
      icon: direction.icon,
    });

    remainingDistance -= stepDistance;
  }

  return steps;
}

// Calculate distance between two coordinates
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Radius of earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Close navigation modal
function closeNavigationModal() {
  const modal = document.getElementById("navigationModal");
  modal.classList.remove("active");
}

// Text-to-speech for directions
function speakDirections() {
  if (!("speechSynthesis" in window)) {
    alert("Voice guidance not supported on this device");
    return;
  }

  const steps = document.querySelectorAll(".step-content h4");
  const utterances = [];

  steps.forEach((step, index) => {
    const text = `Step ${index + 1}: ${step.textContent}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterances.push(utterance);
  });

  utterances.forEach((utterance, index) => {
    utterance.onend = () => {
      if (index < utterances.length - 1) {
        window.speechSynthesis.speak(utterances[index + 1]);
      }
    };
  });

  if (utterances.length > 0) {
    window.speechSynthesis.speak(utterances[0]);
  }
}
