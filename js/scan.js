// Scan JavaScript
let uploadedImage = null;
let detectedItem = null;
let cameraStream = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  loadUserStats();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  // File input
  const fileInput = document.getElementById("fileInput");
  if (fileInput) {
    fileInput.addEventListener("change", handleFileSelect);
  }

  // Drag and drop
  const uploadArea = document.getElementById("uploadArea");
  if (uploadArea) {
    uploadArea.addEventListener("dragover", handleDragOver);
    uploadArea.addEventListener("dragleave", handleDragLeave);
    uploadArea.addEventListener("drop", handleDrop);
  }

  // Camera button
  const captureBtn = document.getElementById("captureBtn");
  if (captureBtn) {
    captureBtn.addEventListener("click", openCamera);
  }
}

// Load user stats
function loadUserStats() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  document.getElementById("userPoints").textContent = currentUser.points || 0;
  document.getElementById("userItems").textContent =
    currentUser.itemsRecycled || 0;
  document.getElementById("userCO2").textContent = (
    currentUser.co2Saved || 0
  ).toFixed(1);

  // Load recent achievements
  loadRecentAchievements();
}

// Load recent achievements
function loadRecentAchievements() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const userAchievements = currentUser.achievements || [];
  const container = document.getElementById("recentAchievements");

  if (userAchievements.length === 0) {
    container.innerHTML =
      '<p class="text-secondary" style="font-size: 0.875rem;">No achievements yet. Start recycling!</p>';
    return;
  }

  const allAchievements = JSON.parse(
    localStorage.getItem("achievements") || "[]",
  );
  const recent = userAchievements.slice(-3).reverse();

  container.innerHTML = recent
    .map((achievementId) => {
      const achievement = allAchievements.find((a) => a.id === achievementId);
      if (!achievement) return "";
      return `
            <div class="achievement-mini" style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: var(--bg-secondary); border-radius: var(--radius-md); margin-bottom: 0.5rem;">
                <i class="fas ${achievement.icon}" style="font-size: 1.5rem; color: ${achievement.color};"></i>
                <div>
                    <div style="font-weight: 600; font-size: 0.875rem;">${achievement.name}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${achievement.description}</div>
                </div>
            </div>
        `;
    })
    .join("");
}

// Handle file select
function handleFileSelect(e) {
  const file = e.target.files[0];
  if (file && file.type.startsWith("image/")) {
    loadImage(file);
  }
}

// Handle drag over
function handleDragOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add("drag-over");
}

// Handle drag leave
function handleDragLeave(e) {
  e.currentTarget.classList.remove("drag-over");
}

// Handle drop
function handleDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove("drag-over");

  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith("image/")) {
    loadImage(file);
  }
}

// Load image
function loadImage(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    uploadedImage = e.target.result;
    showImagePreview(uploadedImage);
  };
  reader.readAsDataURL(file);
}

// Show image preview
function showImagePreview(imageSrc) {
  const placeholder = document.querySelector(".upload-placeholder");
  const preview = document.getElementById("uploadPreview");
  const previewImage = document.getElementById("previewImage");

  placeholder.style.display = "none";
  preview.classList.remove("hidden");
  preview.classList.add("active");
  previewImage.src = imageSrc;
}

// Reset upload
function resetUpload() {
  const placeholder = document.querySelector(".upload-placeholder");
  const preview = document.getElementById("uploadPreview");

  placeholder.style.display = "block";
  preview.classList.add("hidden");
  preview.classList.remove("active");
  uploadedImage = null;
  document.getElementById("fileInput").value = "";
}

// Open camera
function openCamera() {
  const modal = document.getElementById("cameraModal");
  const video = document.getElementById("cameraStream");

  modal.classList.add("active");

  navigator.mediaDevices
    .getUserMedia({ video: { facingMode: "environment" } })
    .then((stream) => {
      cameraStream = stream;
      video.srcObject = stream;
    })
    .catch((err) => {
      showNotification("Unable to access camera: " + err.message, "error");
      closeCameraModal();
    });
}

// Close camera modal
function closeCameraModal() {
  const modal = document.getElementById("cameraModal");
  const video = document.getElementById("cameraStream");

  if (cameraStream) {
    cameraStream.getTracks().forEach((track) => track.stop());
    cameraStream = null;
  }

  video.srcObject = null;
  modal.classList.remove("active");
}

// Capture photo
function capturePhoto() {
  const video = document.getElementById("cameraStream");
  const canvas = document.getElementById("cameraCanvas");
  const context = canvas.getContext("2d");

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  context.drawImage(video, 0, 0);

  uploadedImage = canvas.toDataURL("image/jpeg");
  closeCameraModal();
  showImagePreview(uploadedImage);
}

// Start scanning
function startScanning() {
  // Switch to scanning step
  switchStep(2);

  // Simulate AI detection process
  const steps = [
    { text: "Detecting item type...", progress: 20 },
    { text: "Analyzing image features...", progress: 40 },
    { text: "Measuring dimensions...", progress: 60 },
    { text: "Estimating value...", progress: 80 },
    { text: "Finalizing detection...", progress: 100 },
  ];

  let currentStep = 0;
  const statusEl = document.getElementById("scanningStatus");
  const progressEl = document.getElementById("progressFill");

  const interval = setInterval(() => {
    if (currentStep < steps.length) {
      statusEl.textContent = steps[currentStep].text;
      progressEl.style.width = steps[currentStep].progress + "%";
      currentStep++;
    } else {
      clearInterval(interval);
      // Simulate detection result
      detectItem();
    }
  }, 1000);
}

// Detect item (Simulated AI)
function detectItem() {
  // Simulate AI detection with random results
  const itemTypes = [
    "phone",
    "laptop",
    "battery",
    "charger",
    "cable",
    "earphone",
    "peripheral",
  ];
  const randomType = itemTypes[Math.floor(Math.random() * itemTypes.length)];

  // Get item values
  const category = wasteCategories[randomType];
  const values = wasteItemValues[randomType];

  // Random subtype
  const subtypes = Object.keys(values);
  const randomSubtype = subtypes[Math.floor(Math.random() * subtypes.length)];
  const valueRange = values[randomSubtype];

  // Random value within range
  const estimatedValue = Math.floor(
    Math.random() * (valueRange.max - valueRange.min) + valueRange.min,
  );
  const co2Saved = valueRange.co2;

  // Random confidence (70-99%)
  const confidence = Math.floor(Math.random() * 30 + 70);

  detectedItem = {
    type: randomType,
    subtype: randomSubtype,
    name: category.name,
    icon: category.icon,
    value: estimatedValue,
    co2: co2Saved,
    confidence: confidence,
    condition: randomSubtype,
    image: uploadedImage,
  };

  // Show results
  setTimeout(() => {
    showResults();
  }, 500);
}

// Show results
function showResults() {
  switchStep(3);

  const container = document.getElementById("resultContainer");
  const confidenceColor =
    detectedItem.confidence >= 80
      ? "#10b981"
      : detectedItem.confidence >= 60
        ? "#f59e0b"
        : "#ef4444";

  container.innerHTML = `
        <div class="result-header">
            <img src="${detectedItem.image}" alt="Scanned item" class="result-image">
        </div>
        
        <div class="result-detection">
            <h3><i class="${detectedItem.icon} fas"></i> ${detectedItem.name}</h3>
            <div class="confidence">
                <span class="confidence-indicator">
                    <i class="fas fa-check-circle"></i>
                    ${detectedItem.confidence}% Confidence
                </span>
            </div>
            <div class="result-value">
                <i class="fas fa-coins"></i>
                ${detectedItem.value} Points
            </div>
            <p style="opacity: 0.9; margin-top: 0.5rem;">Estimated based on ${detectedItem.condition} condition</p>
        </div>
        
        <div class="result-details">
            <div class="detail-card">
                <h4><i class="fas fa-leaf"></i> Environmental Impact</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">CO₂ Saved</span>
                        <span class="detail-value">${detectedItem.co2} kg</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Resources Conserved</span>
                        <span class="detail-value">Multiple materials</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Landfill Waste Prevented</span>
                        <span class="detail-value">100%</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Recyclability</span>
                        <span class="detail-value">High</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-card">
                <h4><i class="fas fa-info-circle"></i> Detection Details</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <span class="detail-label">Item Type</span>
                        <span class="detail-value">${detectedItem.name}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Condition</span>
                        <span class="detail-value">${detectedItem.condition}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Confidence Score</span>
                        <span class="detail-value" style="color: ${confidenceColor};">${detectedItem.confidence}%</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Detection Method</span>
                        <span class="detail-value">AI Image Analysis</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="result-actions">
            <button class="btn btn-primary" onclick="confirmRecycling()">
                <i class="fas fa-check"></i>
                Confirm & Recycle
            </button>
            <button class="btn btn-outline" onclick="resetScan()">
                <i class="fas fa-redo"></i>
                Scan Again
            </button>
        </div>
        
        ${
          detectedItem.confidence < 70
            ? `
            <div style="margin-top: 1.5rem; padding: 1rem; background: rgba(239, 68, 68, 0.1); border-radius: var(--radius-lg); border-left: 4px solid var(--danger-color);">
                <p style="color: var(--danger-color); font-weight: 600; margin-bottom: 0.5rem;">
                    <i class="fas fa-exclamation-triangle"></i> Low Confidence Detection
                </p>
                <p style="font-size: 0.875rem; color: var(--text-secondary);">
                    The system is not very confident about this detection. Please verify the item type before confirming.
                </p>
            </div>
        `
            : ""
        }
    `;
}

// Confirm recycling
function confirmRecycling() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

  if (!currentUser.id) {
    showNotification("Please login to continue", "info");
    setTimeout(() => {
      location.href = "index.html";
    }, 1500);
    return;
  }

  // Update user stats
  currentUser.points = (currentUser.points || 0) + detectedItem.value;
  currentUser.itemsRecycled = (currentUser.itemsRecycled || 0) + 1;
  currentUser.co2Saved = (currentUser.co2Saved || 0) + detectedItem.co2;

  // Add to recycling history
  if (!currentUser.recyclingHistory) {
    currentUser.recyclingHistory = [];
  }

  currentUser.recyclingHistory.push({
    id: Date.now().toString(),
    type: detectedItem.type,
    name: detectedItem.name,
    value: detectedItem.value,
    co2: detectedItem.co2,
    confidence: detectedItem.confidence,
    date: new Date().toISOString(),
    image: detectedItem.image,
  });

  // Check for new achievements
  checkAchievements(currentUser);

  // Save user data
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  // Update users array
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const userIndex = users.findIndex((u) => u.id === currentUser.id);
  if (userIndex !== -1) {
    users[userIndex] = currentUser;
    localStorage.setItem("users", JSON.stringify(users));
  }

  // Show confirmation
  showConfirmation();
}

// Check achievements
function checkAchievements(user) {
  const allAchievements = JSON.parse(
    localStorage.getItem("achievements") || "[]",
  );
  const userAchievements = user.achievements || [];

  allAchievements.forEach((achievement) => {
    if (userAchievements.includes(achievement.id)) return;

    let earned = false;

    switch (achievement.id) {
      case "first_recycle":
        earned = user.itemsRecycled >= 1;
        break;
      case "ten_items":
        earned = user.itemsRecycled >= 10;
        break;
      case "fifty_items":
        earned = user.itemsRecycled >= 50;
        break;
      case "hundred_items":
        earned = user.itemsRecycled >= 100;
        break;
      case "thousand_points":
        earned = user.points >= 1000;
        break;
      case "co2_saver":
        earned = user.co2Saved >= 100;
        break;
    }

    if (earned) {
      userAchievements.push(achievement.id);
      showNotification(
        `🏆 Achievement Unlocked: ${achievement.name}!`,
        "success",
      );
    }
  });

  user.achievements = userAchievements;
}

// Show confirmation
function showConfirmation() {
  switchStep(4);

  const container = document.getElementById("confirmationDetails");
  container.innerHTML = `
        <div class="confirmation-stat">
            <span class="confirmation-stat-label">Points Earned</span>
            <span class="confirmation-stat-value">+${detectedItem.value} pts</span>
        </div>
        <div class="confirmation-stat">
            <span class="confirmation-stat-label">CO₂ Saved</span>
            <span class="confirmation-stat-value">+${detectedItem.co2} kg</span>
        </div>
        <div class="confirmation-stat">
            <span class="confirmation-stat-label">Item Recycled</span>
            <span class="confirmation-stat-value">${detectedItem.name}</span>
        </div>
        <div class="confirmation-stat">
            <span class="confirmation-stat-label">Total Points</span>
            <span class="confirmation-stat-value">${JSON.parse(localStorage.getItem("currentUser")).points} pts</span>
        </div>
    `;

  // Update sidebar stats
  loadUserStats();
}

// Switch step
function switchStep(stepNumber) {
  document.querySelectorAll(".scan-step").forEach((step) => {
    step.classList.remove("active");
  });
  document.getElementById("step" + stepNumber).classList.add("active");

  const stepperItems = document.querySelectorAll(".stepper-item");
  stepperItems.forEach((item) => {
    item.classList.remove("active");
    if (Number(item.dataset.step) === stepNumber) {
      item.classList.add("active");
    }
  });
}

// Reset scan
function resetScan() {
  uploadedImage = null;
  detectedItem = null;
  resetUpload();
  switchStep(1);
}
