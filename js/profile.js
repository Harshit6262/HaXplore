// Profile JavaScript
let currentUser = null;
let recyclingChart = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Check if user is logged in
  const savedUser = localStorage.getItem("currentUser");
  if (!savedUser) {
    showNotification("Please login to view your profile", "info");
    setTimeout(() => {
      location.href = "index.html";
      showAuthModal("login");
    }, 1500);
    return;
  }

  currentUser = JSON.parse(savedUser);
  loadProfileData();
  setupTabNavigation();
});

// Load profile data
function loadProfileData() {
  // Update header
  document.getElementById("profileName").textContent =
    currentUser.name || "Guest User";
  document.getElementById("profileEmail").textContent =
    currentUser.email || "guest@example.com";
  document.getElementById("joinedDate").textContent = formatDate(
    currentUser.joinedDate || new Date().toISOString(),
  );

  // Update stats
  document.getElementById("totalPoints").textContent = currentUser.points || 0;
  document.getElementById("totalItems").textContent =
    currentUser.itemsRecycled || 0;
  document.getElementById("totalCO2").textContent = (
    currentUser.co2Saved || 0
  ).toFixed(1);
  document.getElementById("totalAchievements").textContent = (
    currentUser.achievements || []
  ).length;

  // Load all panels
  loadRecyclingHistory();
  loadAchievements();
  loadRewards();
  loadImpactData();
}

// Setup tab navigation
function setupTabNavigation() {
  document.querySelectorAll(".profile-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabName = tab.dataset.tab;
      switchTab(tabName);
    });
  });
}

// Switch tab
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll(".profile-tab").forEach((tab) => {
    tab.classList.remove("active");
    if (tab.dataset.tab === tabName) {
      tab.classList.add("active");
    }
  });

  // Update panels
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.remove("active");
  });
  document.getElementById(tabName + "Panel").classList.add("active");

  // Load chart if impact tab
  if (tabName === "impact" && !recyclingChart) {
    setTimeout(() => createRecyclingChart(), 100);
  }
}

// Load recycling history
function loadRecyclingHistory() {
  const historyList = document.getElementById("historyList");
  const history = currentUser.recyclingHistory || [];

  if (history.length === 0) {
    historyList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>No Recycling History</h3>
                <p>Start recycling to see your history here</p>
                <button class="btn btn-primary" onclick="location.href='scan.html'" style="margin-top: 1rem;">
                    <i class="fas fa-recycle"></i>
                    Recycle Now
                </button>
            </div>
        `;
    return;
  }

  // Sort by date (newest first)
  history.sort((a, b) => new Date(b.date) - new Date(a.date));

  historyList.innerHTML = history
    .map(
      (item) => `
        <div class="history-item">
            ${
              item.image
                ? `
                <img src="${item.image}" alt="${item.name}" class="history-image">
            `
                : `
                <div class="history-icon">
                    <i class="${wasteCategories[item.type]?.icon || "fa-recycle"} fas"></i>
                </div>
            `
            }
            <div class="history-details">
                <div class="history-name">${item.name}</div>
                <div class="history-date">${formatDate(item.date)}</div>
                <div class="history-stats">
                    <span class="history-stat">
                        <i class="fas fa-coins"></i>
                        ${item.value} points
                    </span>
                    <span class="history-stat">
                        <i class="fas fa-leaf"></i>
                        ${item.co2} kg CO₂
                    </span>
                    <span class="history-stat">
                        <i class="fas fa-check-circle"></i>
                        ${item.confidence}% confidence
                    </span>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Load achievements
function loadAchievements() {
  const achievementsList = document.getElementById("achievementsList");
  const allAchievements = JSON.parse(
    localStorage.getItem("achievements") || "[]",
  );
  const userAchievements = currentUser.achievements || [];

  achievementsList.innerHTML = allAchievements
    .map((achievement) => {
      const unlocked = userAchievements.includes(achievement.id);
      let progress = 0;
      let progressText = "";

      // Calculate progress
      switch (achievement.id) {
        case "first_recycle":
          progress = Math.min(
            100,
            ((currentUser.itemsRecycled || 0) / achievement.requirement) * 100,
          );
          progressText = `${currentUser.itemsRecycled || 0}/${achievement.requirement} items`;
          break;
        case "ten_items":
          progress = Math.min(
            100,
            ((currentUser.itemsRecycled || 0) / achievement.requirement) * 100,
          );
          progressText = `${currentUser.itemsRecycled || 0}/${achievement.requirement} items`;
          break;
        case "fifty_items":
          progress = Math.min(
            100,
            ((currentUser.itemsRecycled || 0) / achievement.requirement) * 100,
          );
          progressText = `${currentUser.itemsRecycled || 0}/${achievement.requirement} items`;
          break;
        case "hundred_items":
          progress = Math.min(
            100,
            ((currentUser.itemsRecycled || 0) / achievement.requirement) * 100,
          );
          progressText = `${currentUser.itemsRecycled || 0}/${achievement.requirement} items`;
          break;
        case "thousand_points":
          progress = Math.min(
            100,
            ((currentUser.points || 0) / achievement.requirement) * 100,
          );
          progressText = `${currentUser.points || 0}/${achievement.requirement} points`;
          break;
        case "co2_saver":
          progress = Math.min(
            100,
            ((currentUser.co2Saved || 0) / achievement.requirement) * 100,
          );
          progressText = `${(currentUser.co2Saved || 0).toFixed(1)}/${achievement.requirement} kg`;
          break;
        default:
          progressText = unlocked ? "Completed!" : "In Progress";
      }

      return `
            <div class="achievement-card ${unlocked ? "unlocked" : "locked"}">
                ${unlocked ? '<div class="achievement-badge"><i class="fas fa-check"></i></div>' : ""}
                <div class="achievement-icon" style="background: ${unlocked ? `linear-gradient(135deg, ${achievement.color}, ${achievement.color}dd)` : ""};">
                    <i class="fas ${achievement.icon}"></i>
                </div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-description">${achievement.description}</div>
                <div class="achievement-progress">
                    ${unlocked ? "✓ Unlocked" : progressText}
                </div>
                ${
                  unlocked
                    ? `<button class="achievement-share" onclick="shareAchievement('${achievement.name}')">
                         <i class="fas fa-share-alt"></i> Share
                       </button>`
                    : ""
                }
            </div>
        `;
    })
    .join("");
}

function shareAchievement(name) {
  const text = `I just unlocked the \"${name}\" badge on EcoWaste! ♻️`;
  if (navigator.share) {
    navigator
      .share({ title: "EcoWaste Achievement", text })
      .catch(() => showNotification("Share canceled", "info"));
    return;
  }

  if (navigator.clipboard) {
    navigator.clipboard
      .writeText(text)
      .then(() =>
        showNotification("Achievement copied to clipboard", "success"),
      )
      .catch(() => showNotification("Unable to copy", "error"));
    return;
  }

  showNotification(text, "info");
}

// Load rewards
function loadRewards() {
  const rewardsList = document.getElementById("rewardsList");
  const allRewards = JSON.parse(localStorage.getItem("rewards") || "[]");
  const userPoints = currentUser.points || 0;

  rewardsList.innerHTML = allRewards
    .map((reward) => {
      const canRedeem = userPoints >= reward.points;

      return `
            <div class="reward-card">
                <div class="reward-image" style="background: linear-gradient(135deg, var(--primary-light) 0%, var(--primary-color) 100%); display: flex; align-items: center; justify-content: center;">
                    <i class="fas fa-gift" style="font-size: 3rem; color: white; opacity: 0.5;"></i>
                </div>
                <div class="reward-content">
                    <div class="reward-name">${reward.name}</div>
                    <div class="reward-description">${reward.description}</div>
                    <div class="reward-footer">
                        <div class="reward-points">
                            <i class="fas fa-coins"></i>
                            ${reward.points}
                        </div>
                        <button class="btn-redeem" ${!canRedeem ? "disabled" : ""} onclick="redeemReward('${reward.id}', ${reward.points})">
                            ${canRedeem ? "Redeem" : "Locked"}
                        </button>
                    </div>
                </div>
            </div>
        `;
    })
    .join("");
}

// Redeem reward
function redeemReward(rewardId, points) {
  if (currentUser.points < points) {
    showNotification("Not enough points!", "error");
    return;
  }

  if (!confirm(`Redeem this reward for ${points} points?`)) {
    return;
  }

  // Deduct points
  currentUser.points -= points;

  // Add to redeemed rewards
  if (!currentUser.redeemedRewards) {
    currentUser.redeemedRewards = [];
  }
  currentUser.redeemedRewards.push({
    rewardId,
    date: new Date().toISOString(),
  });

  // Save
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const userIndex = users.findIndex((u) => u.id === currentUser.id);
  if (userIndex !== -1) {
    users[userIndex] = currentUser;
    localStorage.setItem("users", JSON.stringify(users));
  }

  // Update UI
  document.getElementById("totalPoints").textContent = currentUser.points;
  loadRewards();
  showNotification("Reward redeemed successfully! 🎉", "success");
}

// Load impact data
function loadImpactData() {
  const co2 = currentUser.co2Saved || 0;

  // Calculate impact metrics
  const drivingMiles = (co2 * 4.5).toFixed(0); // Rough estimate: 1 kg CO2 = 4.5 km
  const water = (co2 * 50).toFixed(0); // Rough: 1 kg CO2 = 50L water
  const bottles = (water / 0.5).toFixed(0); // 500ml bottles
  const energy = (co2 * 2.5).toFixed(1); // Rough: 1 kg CO2 = 2.5 kWh
  const hours = (energy / 1.2).toFixed(0); // Average home: 1.2 kWh/hour
  const trees = (co2 / 21).toFixed(1); // 1 tree absorbs ~21 kg CO2/year

  document.getElementById("impactCO2").textContent = co2.toFixed(1) + " kg";
  document.getElementById("drivingMiles").textContent = drivingMiles;
  document.getElementById("impactWater").textContent = water + " L";
  document.getElementById("bottles").textContent = bottles;
  document.getElementById("impactEnergy").textContent = energy + " kWh";
  document.getElementById("hours").textContent = hours;
  document.getElementById("impactTrees").textContent = trees;
}

// Create recycling chart
function createRecyclingChart() {
  const ctx = document.getElementById("recyclingChart");
  if (!ctx) return;

  const history = currentUser.recyclingHistory || [];

  // Group by date
  const dataByDate = {};
  history.forEach((item) => {
    const date = new Date(item.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!dataByDate[date]) {
      dataByDate[date] = { items: 0, points: 0, co2: 0 };
    }
    dataByDate[date].items++;
    dataByDate[date].points += item.value;
    dataByDate[date].co2 += item.co2;
  });

  // Get last 7 days
  const dates = Object.keys(dataByDate).slice(-7);
  const itemsData = dates.map((date) => dataByDate[date].items);
  const pointsData = dates.map((date) => dataByDate[date].points);

  if (recyclingChart) {
    recyclingChart.destroy();
  }

  recyclingChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: dates,
      datasets: [
        {
          label: "Items Recycled",
          data: itemsData,
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.1)",
          tension: 0.4,
          fill: true,
        },
        {
          label: "Points Earned",
          data: pointsData,
          borderColor: "#f59e0b",
          backgroundColor: "rgba(245, 158, 11, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
        },
      },
    },
  });
}
