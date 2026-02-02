// Admin Dashboard JavaScript
let adminMap;
let charts = {};

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  setupMenuNavigation();
  loadDashboardData();
  loadOverviewData();
  initializeAdminMap();
  createCharts();
});

// Setup menu navigation
function setupMenuNavigation() {
  document.querySelectorAll(".admin-menu-item").forEach((item) => {
    item.addEventListener("click", () => {
      const view = item.dataset.view;
      switchAdminView(view);
    });
  });
}

// Switch admin view
function switchAdminView(viewName) {
  // Update menu
  document.querySelectorAll(".admin-menu-item").forEach((item) => {
    item.classList.remove("active");
    if (item.dataset.view === viewName) {
      item.classList.add("active");
    }
  });

  // Update views
  document.querySelectorAll(".admin-view").forEach((view) => {
    view.classList.remove("active");
  });
  document.getElementById(viewName + "View").classList.add("active");

  // Load view-specific data
  switch (viewName) {
    case "overview":
      loadOverviewData();
      break;
    case "bins":
      loadBinsTable();
      break;
    case "analytics":
      loadAnalyticsData();
      break;
    case "users":
      loadUsersTable();
      break;
    case "routes":
      generateRoutes();
      break;
    case "alerts":
      loadAllAlerts();
      break;
  }
}

// Load dashboard data
function loadDashboardData() {
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Calculate stats
  let totalRecycled = 0;
  let activeAlerts = 0;

  users.forEach((user) => {
    totalRecycled += user.itemsRecycled || 0;
  });

  bins.forEach((bin) => {
    if (bin.fillLevel >= 90 || bin.status === "maintenance") {
      activeAlerts++;
    }
  });

  // Update quick stats
  document.getElementById("totalBins").textContent = bins.length;
  document.getElementById("totalRecycled").textContent = totalRecycled;
  document.getElementById("activeUsers").textContent = users.length;
  document.getElementById("alertsCount").textContent = activeAlerts;
  document.getElementById("alertCount").textContent = activeAlerts;
}

// Initialize admin map
function initializeAdminMap() {
  const mapEl = document.getElementById("adminMap");
  if (!mapEl) return;

  adminMap = L.map("adminMap").setView([28.6139, 77.209], 11);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }).addTo(adminMap);

  // Add bin markers
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  bins.forEach((bin) => {
    const color =
      bin.status === "open"
        ? bin.fillLevel >= 90
          ? "#ef4444"
          : bin.fillLevel >= 70
            ? "#f59e0b"
            : "#10b981"
        : "#6b7280";

    const marker = L.circleMarker([bin.latitude, bin.longitude], {
      radius: 8,
      fillColor: color,
      color: "white",
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8,
    }).addTo(adminMap);

    marker.bindPopup(`
            <div style="padding: 0.5rem;">
                <strong>${bin.name}</strong><br>
                <span style="color: ${color};">
                    ${bin.status === "open" ? "Open" : "Maintenance"} - ${bin.fillLevel}% Full
                </span>
            </div>
        `);
  });
}

// Create charts
function createCharts() {
  createBinStatusChart();
}

// Create bin status chart
function createBinStatusChart() {
  const ctx = document.getElementById("binStatusChart");
  if (!ctx) return;

  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const statusCounts = {
    available: 0,
    filling: 0,
    nearFull: 0,
    maintenance: 0,
  };

  bins.forEach((bin) => {
    if (bin.status === "maintenance") {
      statusCounts.maintenance++;
    } else if (bin.fillLevel >= 90) {
      statusCounts.nearFull++;
    } else if (bin.fillLevel >= 50) {
      statusCounts.filling++;
    } else {
      statusCounts.available++;
    }
  });

  charts.binStatus = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Available", "Filling", "Near Full", "Maintenance"],
      datasets: [
        {
          data: [
            statusCounts.available,
            statusCounts.filling,
            statusCounts.nearFull,
            statusCounts.maintenance,
          ],
          backgroundColor: ["#10b981", "#f59e0b", "#ef4444", "#6b7280"],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });
}

// Load overview data
function loadOverviewData() {
  loadRecentActivity();
  loadCriticalAlerts();
}

// Load recent activity
function loadRecentActivity() {
  const container = document.getElementById("recentActivity");
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Get recent recycling activities
  let activities = [];
  users.forEach((user) => {
    if (user.recyclingHistory) {
      user.recyclingHistory.forEach((item) => {
        activities.push({
          userName: user.name,
          ...item,
        });
      });
    }
  });

  // Sort by date and take last 5
  activities.sort((a, b) => new Date(b.date) - new Date(a.date));
  activities = activities.slice(0, 5);

  if (activities.length === 0) {
    container.innerHTML =
      '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No recent activity</p>';
    return;
  }

  container.innerHTML = activities
    .map(
      (activity) => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-recycle"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.userName} recycled ${activity.name}</div>
                <div class="activity-time">${getTimeAgo(activity.date)}</div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Load critical alerts
function loadCriticalAlerts() {
  const container = document.getElementById("criticalAlerts");
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");

  const alerts = [];
  bins.forEach((bin) => {
    if (bin.fillLevel >= 90) {
      alerts.push({
        type: "critical",
        title: `${bin.name} is nearly full`,
        description: `Fill level: ${bin.fillLevel}%. Immediate collection required.`,
        time: "Just now",
        binId: bin.id,
      });
    } else if (bin.status === "maintenance") {
      alerts.push({
        type: "warning",
        title: `${bin.name} needs maintenance`,
        description: "Bin is currently offline for maintenance.",
        time: "2 hours ago",
        binId: bin.id,
      });
    }
  });

  if (alerts.length === 0) {
    container.innerHTML =
      '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No critical alerts</p>';
    return;
  }

  container.innerHTML = alerts
    .slice(0, 3)
    .map(
      (alert) => `
        <div class="alert-item ${alert.type}">
            <i class="alert-icon fas fa-exclamation-${alert.type === "critical" ? "circle" : "triangle"}"></i>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-description">${alert.description}</div>
                <div class="alert-time">${alert.time}</div>
            </div>
        </div>
    `,
    )
    .join("");
}

// Load bins table
function loadBinsTable() {
  const tbody = document.getElementById("binsTableBody");
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");

  tbody.innerHTML = bins
    .map(
      (bin) => `
        <tr>
            <td>${bin.id}</td>
            <td>${bin.name}<br><small style="color: var(--text-secondary);">${bin.address}</small></td>
            <td>
                <span class="status-badge ${bin.status}">
                    <i class="fas fa-circle"></i>
                    ${bin.status === "open" ? "Open" : "Maintenance"}
                </span>
            </td>
            <td>
                <div class="fill-level-bar">
                    <div class="fill-level-progress ${bin.fillLevel < 50 ? "low" : bin.fillLevel < 80 ? "medium" : "high"}" 
                         style="width: ${bin.fillLevel}%; background: ${bin.fillLevel < 50 ? "#10b981" : bin.fillLevel < 80 ? "#f59e0b" : "#ef4444"};"></div>
                </div>
                <small>${bin.fillLevel}%</small>
            </td>
            <td>${formatDate(bin.lastMaintenance)}</td>
            <td>
                <i class="fas fa-star" style="color: #f59e0b;"></i>
                ${bin.rating}
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn-icon" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-icon" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `,
    )
    .join("");
}

// Load analytics data
function loadAnalyticsData() {
  createRecyclingTrendChart();
  createWasteCategoriesChart();
  createBinPerformanceChart();
}

// Create recycling trend chart
function createRecyclingTrendChart() {
  const ctx = document.getElementById("recyclingTrendChart");
  if (!ctx || charts.recyclingTrend) return;

  // Generate mock data for last 7 days
  const labels = [];
  const data = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    labels.push(
      date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    );
    data.push(Math.floor(Math.random() * 50) + 20);
  }

  charts.recyclingTrend = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Items Recycled",
          data: data,
          borderColor: "#10b981",
          backgroundColor: "rgba(16, 185, 129, 0.1)",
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
          display: false,
        },
      },
    },
  });
}

// Create waste categories chart
function createWasteCategoriesChart() {
  const ctx = document.getElementById("wasteCategoriesChart");
  if (!ctx || charts.wasteCategories) return;

  charts.wasteCategories = new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Phones",
        "Laptops",
        "Batteries",
        "Chargers",
        "Cables",
        "Others",
      ],
      datasets: [
        {
          label: "Items Count",
          data: [145, 98, 234, 123, 187, 76],
          backgroundColor: [
            "#3b82f6",
            "#8b5cf6",
            "#f59e0b",
            "#ef4444",
            "#06b6d4",
            "#6b7280",
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
      },
    },
  });
}

// Create bin performance chart
function createBinPerformanceChart() {
  const ctx = document.getElementById("binPerformanceChart");
  if (!ctx || charts.binPerformance) return;

  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const labels = bins.map((bin) => bin.name.split(" ")[0]);
  const data = bins.map(() => Math.floor(Math.random() * 100) + 50);

  charts.binPerformance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Items Collected",
          data: data,
          backgroundColor: "#10b981",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
    },
  });
}

// Load users view
function loadUsersTable() {
  const users = getUsersData();
  updateUsersStats(users);
  renderUsersGrid(users);
  renderUsersTable(users);
  setupUsersFilters();
  setupUsersViewToggle();
}

function getUsersData() {
  const stored = JSON.parse(localStorage.getItem("users") || "[]");
  if (stored.length > 0) {
    return stored.map((user, index) => ({
      id: user.id || `U${index + 1}`,
      name: user.name || "User",
      email: user.email || "user@example.com",
      itemsRecycled: user.itemsRecycled || 0,
      points: user.points || 0,
      co2Saved: user.co2Saved || 0,
      joinedDate: user.joinedDate || new Date().toISOString(),
      status: user.status || "active",
      role: user.role || "member",
    }));
  }

  return [
    {
      id: "U001",
      name: "Rajesh Kumar",
      email: "rajesh.kumar@example.com",
      itemsRecycled: 234,
      points: 4120,
      co2Saved: 42.4,
      joinedDate: "2024-11-10",
      status: "active",
      role: "member",
    },
    {
      id: "U002",
      name: "Priya Singh",
      email: "priya.singh@example.com",
      itemsRecycled: 198,
      points: 3560,
      co2Saved: 38.2,
      joinedDate: "2024-08-22",
      status: "active",
      role: "volunteer",
    },
    {
      id: "U003",
      name: "Amit Patel",
      email: "amit.patel@example.com",
      itemsRecycled: 187,
      points: 3325,
      co2Saved: 35.1,
      joinedDate: "2024-05-12",
      status: "active",
      role: "member",
    },
    {
      id: "U004",
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      itemsRecycled: 156,
      points: 2890,
      co2Saved: 28.4,
      joinedDate: "2024-02-17",
      status: "inactive",
      role: "member",
    },
    {
      id: "U005",
      name: "Deepak Sharma",
      email: "deepak.sharma@example.com",
      itemsRecycled: 145,
      points: 2710,
      co2Saved: 26.7,
      joinedDate: "2023-12-30",
      status: "active",
      role: "admin",
    },
    {
      id: "U006",
      name: "Neha Verma",
      email: "neha.verma@example.com",
      itemsRecycled: 102,
      points: 1940,
      co2Saved: 19.2,
      joinedDate: "2024-01-09",
      status: "inactive",
      role: "member",
    },
  ];
}

function updateUsersStats(users) {
  const total = users.length;
  const active = users.filter((u) => u.status === "active").length;
  const inactive = users.filter((u) => u.status === "inactive").length;
  const top = users.filter((u) => u.itemsRecycled >= 150).length;

  document.getElementById("usersTotal").textContent = total;
  document.getElementById("usersActive").textContent = active;
  document.getElementById("usersInactive").textContent = inactive;
  document.getElementById("usersTop").textContent = top;
}

function renderUsersGrid(users) {
  const grid = document.getElementById("usersGrid");
  if (!grid) return;

  if (users.length === 0) {
    grid.innerHTML =
      '<div style="padding: 1rem; color: var(--text-secondary);">No users found.</div>';
    return;
  }

  grid.innerHTML = users
    .map(
      (user) => `
        <div class="user-card">
          <div class="user-card-header">
            <div style="display: flex; align-items: center; flex: 1;">
              <div class="user-avatar">${user.name.charAt(0)}</div>
              <div class="user-meta">
                <div class="user-name">${user.name}</div>
                <div class="user-email">${user.email}</div>
              </div>
            </div>
            <span class="user-badge ${user.status === "active" ? "badge-active" : "badge-inactive"}">
              ${user.status}
            </span>
          </div>

          <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem;">
            <span class="user-badge badge-role">${user.role}</span>
          </div>

          <div class="user-stats">
            <div class="user-stat">
              <div class="user-stat-value">${user.itemsRecycled}</div>
              <div class="user-stat-label">Items</div>
            </div>
            <div class="user-stat">
              <div class="user-stat-value">${user.points}</div>
              <div class="user-stat-label">Points</div>
            </div>
            <div class="user-stat">
              <div class="user-stat-value">${user.co2Saved.toFixed(1)}kg</div>
              <div class="user-stat-label">CO₂ Saved</div>
            </div>
          </div>

          <div class="user-actions">
            <button class="user-action-btn primary" onclick="viewUser('${user.id}')">
              <i class="fas fa-eye"></i> View
            </button>
            <button class="user-action-btn" onclick="messageUser('${user.id}')">
              <i class="fas fa-envelope"></i> Message
            </button>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderUsersTable(users) {
  const tbody = document.getElementById("usersTableBody");
  if (!tbody) return;

  if (users.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="8" style="text-align: center; padding: 2rem;">No users registered</td></tr>';
    return;
  }

  tbody.innerHTML = users
    .map(
      (user) => `
        <tr>
          <td><strong>${user.name}</strong></td>
          <td>${user.email}</td>
          <td>${user.status}</td>
          <td>${user.role}</td>
          <td>${user.itemsRecycled}</td>
          <td>${user.points}</td>
          <td>${user.co2Saved.toFixed(1)} kg</td>
          <td>${formatDate(user.joinedDate)}</td>
        </tr>
      `,
    )
    .join("");
}

function setupUsersFilters() {
  const status = document.getElementById("userStatusFilter");
  const role = document.getElementById("userRoleFilter");
  const search = document.getElementById("userSearch");

  [status, role, search].forEach((el) => {
    if (!el) return;
    el.addEventListener("change", applyUserFilters);
    el.addEventListener("input", applyUserFilters);
  });
}

function applyUserFilters() {
  const users = getUsersData();
  const status = document.getElementById("userStatusFilter").value;
  const role = document.getElementById("userRoleFilter").value;
  const search = document.getElementById("userSearch").value.toLowerCase();

  const filtered = users.filter((user) => {
    const matchStatus = status === "all" || user.status === status;
    const matchRole = role === "all" || user.role === role;
    const matchSearch =
      !search ||
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search);
    return matchStatus && matchRole && matchSearch;
  });

  renderUsersGrid(filtered);
  renderUsersTable(filtered);
}

function resetUserFilters() {
  document.getElementById("userStatusFilter").value = "all";
  document.getElementById("userRoleFilter").value = "all";
  document.getElementById("userSearch").value = "";
  const users = getUsersData();
  renderUsersGrid(users);
  renderUsersTable(users);
  showNotification("User filters reset", "success");
}

function setupUsersViewToggle() {
  const toggles = document.querySelectorAll("#usersView .btn-view-toggle");
  const gridView = document.getElementById("usersGridView");
  const tableView = document.getElementById("usersTableView");
  if (!toggles.length || !gridView || !tableView) return;

  toggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggles.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (btn.dataset.view === "grid") {
        gridView.style.display = "block";
        tableView.style.display = "none";
      } else {
        gridView.style.display = "none";
        tableView.style.display = "block";
      }
    });
  });
}

function exportUsersCSV() {
  const users = getUsersData();
  const rows = [
    [
      "Name",
      "Email",
      "Status",
      "Role",
      "Items",
      "Points",
      "CO2 Saved",
      "Joined",
    ],
    ...users.map((u) => [
      u.name,
      u.email,
      u.status,
      u.role,
      u.itemsRecycled,
      u.points,
      u.co2Saved,
      formatDate(u.joinedDate),
    ]),
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  downloadFile(csv, "users.csv", "text/csv");
  showNotification("Users exported as CSV", "success");
}

function viewUser(userId) {
  showNotification(`Viewing user ${userId}`, "info");
}

function messageUser(userId) {
  showNotification(`Messaging user ${userId}`, "info");
}

// Alerts cache
let alertsCache = [];

// Load all alerts
function loadAllAlerts() {
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const alerts = [];

  bins.forEach((bin) => {
    if (bin.fillLevel >= 90) {
      alerts.push({
        type: "critical",
        title: `${bin.name} is nearly full`,
        description: `Fill level: ${bin.fillLevel}%. Immediate collection required to prevent overflow.`,
        time: "Just now",
        bin: bin.name,
      });
    } else if (bin.fillLevel >= 70) {
      alerts.push({
        type: "warning",
        title: `${bin.name} is filling up`,
        description: `Fill level: ${bin.fillLevel}%. Schedule collection within 24 hours.`,
        time: "1 hour ago",
        bin: bin.name,
      });
    }

    if (bin.status === "maintenance") {
      alerts.push({
        type: "maintenance",
        title: `${bin.name} under maintenance`,
        description:
          "Bin is currently offline. Expected to be back online in 2-3 hours.",
        time: "2 hours ago",
        bin: bin.name,
      });
    }
  });

  alertsCache = alerts;
  updateAlertsStats(alertsCache);
  renderAlerts(alertsCache);
  setupAlertFilters();
}

function updateAlertsStats(alerts) {
  const total = alerts.length;
  const critical = alerts.filter((a) => a.type === "critical").length;
  const warning = alerts.filter((a) => a.type === "warning").length;
  const maintenance = alerts.filter((a) => a.type === "maintenance").length;

  const totalEl = document.getElementById("alertsTotal");
  const criticalEl = document.getElementById("alertsCritical");
  const warningEl = document.getElementById("alertsWarning");
  const maintenanceEl = document.getElementById("alertsMaintenance");

  if (totalEl) totalEl.textContent = total;
  if (criticalEl) criticalEl.textContent = critical;
  if (warningEl) warningEl.textContent = warning;
  if (maintenanceEl) maintenanceEl.textContent = maintenance;
}

function renderAlerts(alerts) {
  const container = document.getElementById("allAlertsList");
  if (!container) return;

  if (alerts.length === 0) {
    container.innerHTML =
      '<div class="empty-state"><i class="fas fa-check-circle"></i><h3>All Clear!</h3><p>No active alerts at this time.</p></div>';
    return;
  }

  container.innerHTML = alerts
    .map(
      (alert) => `
        <div class="alert-card ${alert.type}">
          <div class="alert-card-top">
            <div class="alert-icon ${alert.type}">
              <i class="fas fa-exclamation-${
                alert.type === "critical"
                  ? "circle"
                  : alert.type === "warning"
                    ? "triangle"
                    : "tools"
              }"></i>
            </div>
            <div class="alert-title-wrap">
              <div class="alert-title">${alert.title}</div>
              <div class="alert-meta">
                <span class="alert-chip"><i class="fas fa-map-marker-alt"></i> ${alert.bin}</span>
                <span class="alert-chip"><i class="fas fa-clock"></i> ${alert.time}</span>
              </div>
            </div>
            <span class="alert-pill ${alert.type}">${alert.type}</span>
          </div>

          <div class="alert-description">${alert.description}</div>

          <div class="alert-divider"></div>

          <div class="alert-actions">
            <button class="alert-action-btn primary" onclick="acknowledgeAlert('${alert.title.replace(/'/g, "\'")}')">
              <i class="fas fa-check"></i> Acknowledge
            </button>
            <button class="alert-action-btn" onclick="openAlertDetails('${alert.title.replace(/'/g, "\'")}')">
              <i class="fas fa-eye"></i> Details
            </button>
          </div>
        </div>
      `,
    )
    .join("");
}

function setupAlertFilters() {
  const search = document.getElementById("alertSearch");
  const type = document.getElementById("alertTypeFilter");
  const sort = document.getElementById("alertSort");

  [search, type, sort].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", applyAlertFilters);
    el.addEventListener("change", applyAlertFilters);
  });
}

function applyAlertFilters() {
  const search =
    document.getElementById("alertSearch")?.value.toLowerCase() || "";
  const type = document.getElementById("alertTypeFilter")?.value || "all";
  const sort = document.getElementById("alertSort")?.value || "newest";

  let filtered = alertsCache.filter((a) => {
    const matchType = type === "all" || a.type === type;
    const matchSearch =
      !search ||
      a.title.toLowerCase().includes(search) ||
      a.description.toLowerCase().includes(search) ||
      a.bin.toLowerCase().includes(search);
    return matchType && matchSearch;
  });

  if (sort === "severity") {
    const order = { critical: 1, warning: 2, maintenance: 3 };
    filtered = filtered.sort((a, b) => order[a.type] - order[b.type]);
  } else if (sort === "oldest") {
    filtered = [...filtered].reverse();
  }

  renderAlerts(filtered);
}

function resetAlertFilters() {
  const search = document.getElementById("alertSearch");
  const type = document.getElementById("alertTypeFilter");
  const sort = document.getElementById("alertSort");
  if (search) search.value = "";
  if (type) type.value = "all";
  if (sort) sort.value = "newest";
  renderAlerts(alertsCache);
  showNotification("Alert filters reset", "success");
}

function refreshAlerts() {
  loadAllAlerts();
  showNotification("Alerts refreshed", "success");
}

function acknowledgeAlert(title) {
  showNotification(`Alert acknowledged: ${title}`, "success");
}

function openAlertDetails(title) {
  showNotification(`Opening alert: ${title}`, "info");
}

function generateRoutes() {
  const bins = JSON.parse(localStorage.getItem("ewasteBins") || "[]");
  const priorityBins = bins
    .filter((bin) => bin.fillLevel >= 80 || bin.status === "maintenance")
    .sort((a, b) => b.fillLevel - a.fillLevel);

  const routesList = document.getElementById("routesList");
  const routeBins = document.getElementById("routeBins");
  const routeDistance = document.getElementById("routeDistance");
  const routeTime = document.getElementById("routeTime");
  const routePriority = document.getElementById("routePriority");

  const routeA = priorityBins.slice(0, 3);
  const routeB = priorityBins.slice(3, 6);

  const routes = [
    {
      id: "Route A",
      driver: "Truck 1",
      bins: routeA,
      distance: routeA.length ? 12 + routeA.length * 2 : 0,
      time: routeA.length ? 1.5 + routeA.length * 0.3 : 0,
    },
    {
      id: "Route B",
      driver: "Truck 2",
      bins: routeB,
      distance: routeB.length ? 10 + routeB.length * 2 : 0,
      time: routeB.length ? 1.3 + routeB.length * 0.3 : 0,
    },
  ];

  routesList.innerHTML = routes
    .map(
      (route) => `
        <div class="route-card">
          <div class="route-header">
            <span>${route.id}</span>
            <span>${route.driver}</span>
          </div>
          <div>Stops: ${route.bins.length}</div>
          <div>ETA: ${route.time.toFixed(1)} hrs • ${route.distance.toFixed(1)} km</div>
          <div class="route-bins">
            ${route.bins.length ? route.bins.map((bin) => `<span class="route-chip">${bin.name}</span>`).join("") : "No priority bins"}
          </div>
        </div>
      `,
    )
    .join("");

  const totalBins = routeA.length + routeB.length;
  routeBins.textContent = totalBins;
  routeDistance.textContent = `${(routes[0].distance + routes[1].distance).toFixed(1)} km`;
  routeTime.textContent = `${(routes[0].time + routes[1].time).toFixed(1)} hrs`;
  routePriority.textContent = priorityBins.length;
}

// Clear all alerts
function clearAllAlerts() {
  showNotification("All alerts marked as read", "success");
  document.getElementById("alertCount").textContent = "0";
}

// Refresh data
function refreshData() {
  showLoading();
  setTimeout(() => {
    loadDashboardData();
    loadRecentActivity();
    loadCriticalAlerts();
    hideLoading();
    showNotification("Dashboard data refreshed", "success");
  }, 1000);
}

// Helper: Get time ago
function getTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return Math.floor(seconds / 60) + " minutes ago";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " hours ago";
  return Math.floor(seconds / 86400) + " days ago";
}

// ==================== ENHANCED BINS MANAGEMENT ====================

// Sample bins data
const binsData = [
  {
    id: "BIN001",
    location: "Downtown Market",
    area: "downtown",
    status: "active",
    fillLevel: 45,
    lastMaintenance: "2026-01-28",
    rating: 4.8,
    capacity: 100,
  },
  {
    id: "BIN002",
    location: "Central Park",
    area: "downtown",
    status: "nearly-full",
    fillLevel: 82,
    lastMaintenance: "2026-01-25",
    rating: 4.6,
    capacity: 100,
  },
  {
    id: "BIN003",
    location: "Suburb Plaza",
    area: "suburbs",
    status: "full",
    fillLevel: 98,
    lastMaintenance: "2026-01-20",
    rating: 4.2,
    capacity: 100,
  },
  {
    id: "BIN004",
    location: "Industrial Zone",
    area: "industrial",
    status: "active",
    fillLevel: 35,
    lastMaintenance: "2026-01-29",
    rating: 4.5,
    capacity: 150,
  },
  {
    id: "BIN005",
    location: "Residential District",
    area: "residential",
    status: "maintenance",
    fillLevel: 0,
    lastMaintenance: "2026-02-01",
    rating: 4.9,
    capacity: 80,
  },
  {
    id: "BIN006",
    location: "Shopping Center",
    area: "downtown",
    status: "active",
    fillLevel: 62,
    lastMaintenance: "2026-01-27",
    rating: 4.7,
    capacity: 100,
  },
  {
    id: "BIN007",
    location: "Suburbs North",
    area: "suburbs",
    status: "nearly-full",
    fillLevel: 75,
    lastMaintenance: "2026-01-26",
    rating: 4.4,
    capacity: 100,
  },
  {
    id: "BIN008",
    location: "Industrial Sector",
    area: "industrial",
    status: "offline",
    fillLevel: 50,
    lastMaintenance: "2026-01-15",
    rating: 3.9,
    capacity: 150,
  },
  {
    id: "BIN009",
    location: "City Center",
    area: "downtown",
    status: "active",
    fillLevel: 55,
    lastMaintenance: "2026-01-30",
    rating: 4.8,
    capacity: 100,
  },
  {
    id: "BIN010",
    location: "Residential Avenue",
    area: "residential",
    status: "active",
    fillLevel: 40,
    lastMaintenance: "2026-02-01",
    rating: 4.7,
    capacity: 80,
  },
  {
    id: "BIN011",
    location: "Harbor District",
    area: "industrial",
    status: "nearly-full",
    fillLevel: 88,
    lastMaintenance: "2026-01-24",
    rating: 4.3,
    capacity: 150,
  },
  {
    id: "BIN012",
    location: "Suburb Station",
    area: "suburbs",
    status: "active",
    fillLevel: 48,
    lastMaintenance: "2026-02-01",
    rating: 4.6,
    capacity: 100,
  },
];

// Load bins table with enhanced view
function loadBinsTable() {
  // Update stats
  updateBinsStats();

  // Render grid view by default
  renderBinsGrid(binsData);

  // Setup event listeners
  setupBinsViewToggle();
  setupBinsFilters();
}

// Update bins statistics
function updateBinsStats() {
  const active = binsData.filter((b) => b.status === "active").length;
  const maintenance = binsData.filter((b) => b.status === "maintenance").length;
  const full = binsData.filter(
    (b) => b.status === "full" || b.status === "offline",
  ).length;
  const avgFill = Math.round(
    binsData.reduce((sum, b) => sum + b.fillLevel, 0) / binsData.length,
  );

  document.getElementById("activeBinsCount").textContent = active;
  document.getElementById("needsMaintenanceCount").textContent = maintenance;
  document.getElementById("fullBinsCount").textContent = full;
  document.getElementById("avgFillLevel").textContent = avgFill + "%";
}

// Render bins as grid
function renderBinsGrid(bins) {
  const container = document.getElementById("binsGridContainer");
  container.innerHTML = bins
    .map(
      (bin) => `
    <div class="bin-card" onclick="viewBinDetails('${bin.id}')">
      <div class="bin-card-header">
        <div class="bin-id">${bin.id}</div>
        <span class="bin-status-badge bin-status-${bin.status}">
          ${getStatusIcon(bin.status)} ${bin.status.replace("-", " ")}
        </span>
      </div>
      
      <div class="bin-info">
        <div class="bin-info-row">
          <span class="bin-info-label"><i class="fas fa-map-marker-alt"></i> Location</span>
          <span class="bin-info-value">${bin.location}</span>
        </div>
        <div class="bin-info-row">
          <span class="bin-info-label"><i class="fas fa-cube"></i> Capacity</span>
          <span class="bin-info-value">${bin.capacity}L</span>
        </div>
        <div class="bin-info-row">
          <span class="bin-info-label"><i class="fas fa-star"></i> Rating</span>
          <span class="bin-info-value">${bin.rating} ⭐</span>
        </div>
      </div>

      <div class="fill-level-container">
        <div class="fill-level-header">
          <span style="font-weight: 600;">Fill Level</span>
          <span>${bin.fillLevel}%</span>
        </div>
        <div class="fill-level-bar">
          <div class="fill-level-progress" style="width: ${bin.fillLevel}%"></div>
        </div>
      </div>

      <div class="bin-info">
        <div class="bin-info-row">
          <span class="bin-info-label"><i class="fas fa-wrench"></i> Last Maintained</span>
          <span class="bin-info-value">${getTimeAgo(bin.lastMaintenance)}</span>
        </div>
      </div>

      <div class="bin-card-actions">
        <button class="bin-action-btn bin-action-btn-primary" onclick="event.stopPropagation(); editBin('${bin.id}')">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="bin-action-btn bin-action-btn-secondary" onclick="event.stopPropagation(); deleteBin('${bin.id}')">
          <i class="fas fa-trash"></i> Delete
        </button>
      </div>
    </div>
  `,
    )
    .join("");
}

// Render bins as table
function renderBinsTable(bins) {
  const tbody = document.getElementById("binsTableBody");
  tbody.innerHTML = bins
    .map(
      (bin) => `
    <tr>
      <td><strong>${bin.id}</strong></td>
      <td>${bin.location}</td>
      <td><span class="bin-status-badge bin-status-${bin.status}">${getStatusIcon(bin.status)} ${bin.status}</span></td>
      <td>
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <div style="flex: 1; height: 6px; background: var(--bg-secondary); border-radius: 3px; overflow: hidden;">
            <div style="height: 100%; background: linear-gradient(90deg, #10b981, #f59e0b, #ef4444); width: ${bin.fillLevel}%;"></div>
          </div>
          ${bin.fillLevel}%
        </div>
      </td>
      <td>${getTimeAgo(bin.lastMaintenance)}</td>
      <td>${bin.rating} ⭐</td>
      <td>
        <button class="btn btn-sm" onclick="editBin('${bin.id}')" style="background: var(--primary-color); color: white; border: none; padding: 0.35rem 0.75rem; border-radius: 6px; cursor: pointer;">Edit</button>
      </td>
    </tr>
  `,
    )
    .join("");
}

// Get status icon
function getStatusIcon(status) {
  const icons = {
    active: "✅",
    "nearly-full": "⚠️",
    full: "🔴",
    maintenance: "🔧",
    offline: "⛔",
  };
  return icons[status] || "📦";
}

// Setup view toggle
function setupBinsViewToggle() {
  document.querySelectorAll(".btn-view-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;

      // Update active button
      document
        .querySelectorAll(".btn-view-toggle")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Update views
      const gridContainer =
        document.getElementById("binsGridContainer").parentElement;
      const tableView = document.getElementById("binsTableView");

      if (view === "grid") {
        gridContainer.style.display = "block";
        tableView.classList.remove("active");
      } else {
        gridContainer.style.display = "none";
        tableView.classList.add("active");
        renderBinsTable(binsData);
      }
    });
  });
}

// Setup filters
function setupBinsFilters() {
  const statusFilter = document.getElementById("binStatusFilter");
  const locationFilter = document.getElementById("binLocationFilter");
  const searchInput = document.getElementById("binSearch");

  [statusFilter, locationFilter, searchInput].forEach((el) => {
    el.addEventListener("change", applyBinsFilters);
    el.addEventListener("input", applyBinsFilters);
  });
}

// Apply filters
function applyBinsFilters() {
  const status = document.getElementById("binStatusFilter").value;
  const location = document.getElementById("binLocationFilter").value;
  const search = document.getElementById("binSearch").value.toLowerCase();

  let filtered = binsData.filter((bin) => {
    const matchStatus = status === "all" || bin.status === status;
    const matchLocation = location === "all" || bin.area === location;
    const matchSearch =
      !search ||
      bin.id.toLowerCase().includes(search) ||
      bin.location.toLowerCase().includes(search);
    return matchStatus && matchLocation && matchSearch;
  });

  renderBinsGrid(filtered);
}

// Reset filters
function resetBinFilters() {
  document.getElementById("binStatusFilter").value = "all";
  document.getElementById("binLocationFilter").value = "all";
  document.getElementById("binSearch").value = "";
  renderBinsGrid(binsData);
  showNotification("Filters reset", "success");
}

// View bin details
function viewBinDetails(binId) {
  const bin = binsData.find((b) => b.id === binId);
  if (bin) {
    showNotification(
      `Viewing details for ${bin.id} at ${bin.location}`,
      "info",
    );
  }
}

// Edit bin
function editBin(binId) {
  const bin = binsData.find((b) => b.id === binId);
  if (bin) {
    showNotification(`Editing ${bin.id}...`, "info");
    // TODO: Open edit modal
  }
}

// Delete bin
function deleteBin(binId) {
  if (confirm(`Are you sure you want to delete bin ${binId}?`)) {
    const index = binsData.findIndex((b) => b.id === binId);
    if (index > -1) {
      binsData.splice(index, 1);
      renderBinsGrid(binsData);
      updateBinsStats();
      showNotification(`Bin ${binId} deleted successfully`, "success");
    }
  }
}

// Show add bin modal
function showAddBinModal() {
  showNotification("Add New Bin feature coming soon!", "info");

  // ==================== ENHANCED ANALYTICS ====================

  // Analytics data
  const analyticsData = {
    totalItems: 45240,
    co2Saved: 1158,
    activeUsers: 1247,
    totalValue: 125680,
    topBins: [
      { id: "BIN001", location: "Downtown Market", items: 1245, rating: 4.8 },
      { id: "BIN009", location: "City Center", items: 1098, rating: 4.8 },
      { id: "BIN006", location: "Shopping Center", items: 987, rating: 4.7 },
      { id: "BIN002", location: "Central Park", items: 856, rating: 4.6 },
      { id: "BIN012", location: "Suburb Station", items: 745, rating: 4.6 },
    ],
    topContributors: [
      { name: "Rajesh Kumar", items: 234, co2: 42, city: "Delhi" },
      { name: "Priya Singh", items: 198, co2: 38, city: "Delhi" },
      { name: "Amit Patel", items: 187, co2: 35, city: "Mumbai" },
      { name: "Sarah Johnson", items: 156, co2: 28, city: "Bangalore" },
      { name: "Deepak Sharma", items: 145, co2: 26, city: "Delhi" },
    ],
    commonWaste: [
      { type: "Plastic Bottles", count: 8542, percentage: 18.9 },
      { type: "Paper/Cardboard", count: 7834, percentage: 17.3 },
      { type: "Metal Cans", count: 6234, percentage: 13.8 },
      { type: "Glass", count: 5123, percentage: 11.3 },
      { type: "E-waste", count: 4156, percentage: 9.2 },
      { type: "Organic", count: 3351, percentage: 7.4 },
      { type: "Other", count: 2000, percentage: 4.4 },
    ],
  };

  // Load analytics data
  function loadAnalyticsData() {
    // Update KPIs
    document.getElementById("kpiTotalItems").textContent =
      analyticsData.totalItems.toLocaleString();
    document.getElementById("kpiCO2Saved").textContent =
      analyticsData.co2Saved.toLocaleString();
    document.getElementById("kpiActiveUsers").textContent =
      analyticsData.activeUsers.toLocaleString();
    document.getElementById("kpiTotalValue").textContent =
      "₹" + (analyticsData.totalValue / 1000).toFixed(1) + "k";

    // Load top bins
    loadTopBins();

    // Load top contributors
    loadTopContributors();

    // Load common waste
    loadCommonWaste();

    // Setup date filter
    setupAnalyticsDateFilter();
  }

  // Load top bins
  function loadTopBins() {
    const container = document.getElementById("topBinsContainer");
    container.innerHTML = analyticsData.topBins
      .map(
        (bin, idx) => `
    <div style="display: flex; align-items: center; gap: 1rem; padding: 0.75rem; border-bottom: 1px solid var(--border-color); ${idx === 0 ? "border-top: 1px solid var(--border-color);" : ""}">
      <div style="font-size: 1.5rem; color: ${["#fbbf24", "#a3a3a3", "#d97706", "#6b7280", "#9ca3af"][idx]};">
        ${idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : "⭐"}
      </div>
      <div style="flex: 1;">
        <div style="font-weight: 600; color: var(--text-primary);">${bin.location}</div>
        <div style="font-size: 0.875rem; color: var(--text-secondary);">${bin.id}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 700; color: var(--primary-color);">${bin.items}</div>
        <div style="font-size: 0.875rem; color: #fbbf24;">⭐ ${bin.rating}</div>
      </div>
    </div>
  `,
      )
      .join("");
  }

  // Load top contributors
  function loadTopContributors() {
    const container = document.getElementById("topContributorsContainer");
    container.innerHTML = analyticsData.topContributors
      .map(
        (user, idx) => `
    <div style="display: flex; align-items: center; gap: 1rem; padding: 0.75rem; border-bottom: 1px solid var(--border-color); ${idx === 0 ? "border-top: 1px solid var(--border-color);" : ""}">
      <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #667eea, #764ba2); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700;">
        ${user.name.charAt(0)}
      </div>
      <div style="flex: 1;">
        <div style="font-weight: 600; color: var(--text-primary);">${user.name}</div>
        <div style="font-size: 0.75rem; color: var(--text-secondary);">${user.city}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-weight: 700; font-size: 0.875rem;">${user.items} items</div>
        <div style="font-size: 0.75rem; color: #10b981;">-${user.co2}kg CO₂</div>
      </div>
    </div>
  `,
      )
      .join("");
  }

  // Load common waste
  function loadCommonWaste() {
    const container = document.getElementById("commonWasteContainer");
    container.innerHTML = analyticsData.commonWaste
      .map(
        (waste) => `
    <div style="padding: 0.75rem; border-bottom: 1px solid var(--border-color);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
        <span style="font-weight: 600;">${waste.type}</span>
        <span style="font-weight: 700; color: var(--primary-color);">${waste.percentage}%</span>
      </div>
      <div style="width: 100%; height: 6px; background: var(--bg-secondary); border-radius: 3px; overflow: hidden;">
        <div style="height: 100%; background: linear-gradient(90deg, #667eea, #764ba2); width: ${waste.percentage}%;"></div>
      </div>
    </div>
  `,
      )
      .join("");
  }

  // Setup analytics date filter
  function setupAnalyticsDateFilter() {
    const filter = document.getElementById("analyticsDateFilter");
    if (filter) {
      filter.addEventListener("change", () => {
        showNotification(
          `Loading analytics for last ${filter.value} days...`,
          "info",
        );
        // In real app, would reload data here
      });
    }
  }

  // Export functions
  function exportAnalyticsData() {
    showNotification("Preparing analytics export...", "info");
    exportToCSV();
  }

  function exportToCSV() {
    const csv =
      "Metric,Value\nTotal Items Recycled," +
      analyticsData.totalItems +
      "\nCO2 Prevented (kg)," +
      analyticsData.co2Saved +
      "\nActive Users," +
      analyticsData.activeUsers +
      "\nTotal Value (₹)," +
      analyticsData.totalValue;
    downloadFile(csv, "analytics.csv", "text/csv");
    showNotification("Analytics exported as CSV", "success");
  }

  function exportToPDF() {
    showNotification("PDF export feature coming soon!", "info");
  }

  function exportToExcel() {
    showNotification("Excel export feature coming soon!", "info");
  }

  function printReport() {
    window.print();
    showNotification("Print dialog opened", "info");
  }

  function downloadFile(content, filename, type) {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:" + type + ";charset=utf-8," + encodeURIComponent(content),
    );
    element.setAttribute("download", filename);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }
}
