// ===== LEADERBOARD FUNCTIONALITY =====

// Sample leaderboard data
const leaderboardData = [
  {
    rank: 1,
    name: "Priya Singh",
    items: 1247,
    points: 45890,
    co2: 2847,
    streak: 87,
  },
  {
    rank: 2,
    name: "Arjun Patel",
    items: 1103,
    points: 42560,
    co2: 2564,
    streak: 65,
  },
  {
    rank: 3,
    name: "Neha Sharma",
    items: 987,
    points: 38920,
    co2: 2341,
    streak: 54,
  },
  {
    rank: 4,
    name: "Raj Kumar",
    items: 856,
    points: 35480,
    co2: 2105,
    streak: 42,
  },
  {
    rank: 5,
    name: "Ananya Verma",
    items: 745,
    points: 31250,
    co2: 1876,
    streak: 38,
  },
  {
    rank: 6,
    name: "Vikram Singh",
    items: 698,
    points: 28910,
    co2: 1745,
    streak: 35,
  },
  {
    rank: 7,
    name: "Kavya Reddy",
    items: 612,
    points: 25670,
    co2: 1564,
    streak: 28,
  },
  {
    rank: 8,
    name: "Aditya Nair",
    items: 587,
    points: 23450,
    co2: 1487,
    streak: 25,
  },
  {
    rank: 9,
    name: "Sanya Bhat",
    items: 534,
    points: 21890,
    co2: 1354,
    streak: 21,
  },
  {
    rank: 10,
    name: "Rohan Gupta",
    items: 501,
    points: 19870,
    co2: 1245,
    streak: 18,
  },
];

const monthlyChallengeData = [
  { rank: 1, name: "Priya Singh", items: 245, points: 12450, bonus: 24900 },
  { rank: 2, name: "Arjun Patel", items: 198, points: 9890, bonus: 19780 },
  { rank: 3, name: "Neha Sharma", items: 167, points: 8340, bonus: 16680 },
  { rank: 4, name: "Raj Kumar", items: 145, points: 7250, bonus: 14500 },
  { rank: 5, name: "Ananya Verma", items: 123, points: 6150, bonus: 12300 },
];

const challengesData = [
  {
    id: 1,
    title: "Phone Recycler",
    description: "Recycle 10 old phones",
    progress: 7,
    target: 10,
    reward: "500 Points",
    badge: "📱",
  },
  {
    id: 2,
    title: "Cable Master",
    description: "Recycle 25 cables",
    progress: 18,
    target: 25,
    reward: "750 Points",
    badge: "🔌",
  },
  {
    id: 3,
    title: "Battery Hero",
    description: "Recycle 15 batteries",
    progress: 12,
    target: 15,
    reward: "600 Points",
    badge: "🔋",
  },
  {
    id: 4,
    title: "Laptop Legend",
    description: "Recycle 3 laptops",
    progress: 2,
    target: 3,
    reward: "1000 Points",
    badge: "💻",
  },
  {
    id: 5,
    title: "Eco Warrior",
    description: "Recycle 50 items in a month",
    progress: 35,
    target: 50,
    reward: "1500 Points",
    badge: "⚔️",
  },
  {
    id: 6,
    title: "7-Day Streak",
    description: "Recycle for 7 consecutive days",
    progress: 5,
    target: 7,
    reward: "800 Points",
    badge: "🔥",
  },
];

// Initialize leaderboard
function initializeLeaderboard() {
  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", switchTab);
  });

  // Load initial data
  loadGlobalLeaderboard();
  loadMonthlyChallenge();
  loadChallenges();

  // Update user rank from localStorage
  updateUserRank();
}

function switchTab(e) {
  const tabName = e.target.closest(".tab-btn").getAttribute("data-tab");

  // Update active tab button
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  e.target.closest(".tab-btn").classList.add("active");

  // Update active tab pane
  document
    .querySelectorAll(".tab-pane")
    .forEach((pane) => pane.classList.remove("active"));
  document.getElementById(tabName + "-tab").classList.add("active");
}

function loadGlobalLeaderboard() {
  const tbody = document.getElementById("globalLeaderboard");
  tbody.innerHTML = "";

  leaderboardData.forEach((user) => {
    const rankClass =
      user.rank === 1
        ? "rank-1"
        : user.rank === 2
          ? "rank-2"
          : user.rank === 3
            ? "rank-3"
            : "rank-other";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <span class="rank-badge ${rankClass}">${user.rank}</span>
      </td>
      <td>
        <div class="user-cell">
          <div class="user-avatar">${user.name.charAt(0)}</div>
          <div class="user-info">
            <h4>${user.name}</h4>
            <p>Recycling Champion</p>
          </div>
        </div>
      </td>
      <td><strong>${user.items}</strong> items</td>
      <td><strong>${user.points.toLocaleString()}</strong> pts</td>
      <td><strong>${user.co2.toLocaleString()}</strong> kg</td>
      <td>
        <span style="color: #ff6b6b; font-weight: 600;">
          <i class="fas fa-fire"></i> ${user.streak}
        </span>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function loadMonthlyChallenge() {
  const tbody = document.getElementById("monthlyLeaderboard");
  tbody.innerHTML = "";

  monthlyChallengeData.forEach((user) => {
    const rankClass =
      user.rank === 1
        ? "rank-1"
        : user.rank === 2
          ? "rank-2"
          : user.rank === 3
            ? "rank-3"
            : "rank-other";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <span class="rank-badge ${rankClass}">${user.rank}</span>
      </td>
      <td>
        <div class="user-cell">
          <div class="user-avatar">${user.name.charAt(0)}</div>
          <div class="user-info">
            <h4>${user.name}</h4>
            <p>Active Player</p>
          </div>
        </div>
      </td>
      <td><strong>${user.items}</strong></td>
      <td><strong>${user.points}</strong> pts</td>
      <td style="color: var(--primary-color); font-weight: 600;">+${user.bonus} pts</td>
    `;
    tbody.appendChild(row);
  });
}

function loadChallenges() {
  const container = document.getElementById("challengesContainer");
  container.innerHTML = "";

  challengesData.forEach((challenge) => {
    const percentage = Math.round(
      (challenge.progress / challenge.target) * 100,
    );
    const isCompleted = challenge.progress >= challenge.target;

    const card = document.createElement("div");
    card.className = "challenge-item";
    card.innerHTML = `
      <div class="challenge-icon">${challenge.badge}</div>
      <h3>${challenge.title}</h3>
      <p>${challenge.description}</p>
      <div class="challenge-progress">
        <div class="challenge-progress-label">
          <span>Progress</span>
          <span>${percentage}%</span>
        </div>
        <div class="challenge-progress-bar">
          <div class="challenge-progress-fill" style="width: ${percentage}%"></div>
        </div>
        <small style="color: var(--text-secondary);">${challenge.progress} / ${challenge.target}</small>
      </div>
      <div style="margin: 1rem 0; padding: 0.75rem; background: var(--surface-bg); border-radius: var(--radius-md); text-align: center;">
        <strong>${challenge.reward}</strong>
      </div>
      <button class="challenge-btn" ${isCompleted ? "disabled" : ""}>
        ${isCompleted ? "✓ Completed" : "Join Challenge"}
      </button>
    `;
    container.appendChild(card);
  });
}

function updateUserRank() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
  const userItems = currentUser.itemsRecycled || 256;
  const userPoints = currentUser.points || 12450;
  const userStreak = currentUser.streak || 8;

  document.getElementById("userItems").textContent = userItems;
  document.getElementById("userPoints").textContent =
    userPoints.toLocaleString();
  document.getElementById("userStreak").textContent = userStreak;
}

// Initialize on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeLeaderboard);
} else {
  initializeLeaderboard();
}
