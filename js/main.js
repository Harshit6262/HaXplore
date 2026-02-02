// Main JavaScript for navigation and common functionality

// Mobile menu toggle
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = hamburger.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
  });
}

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (navbar) {
    if (currentScroll > 100) {
      navbar.style.boxShadow = "0 4px 6px -1px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.boxShadow = "0 1px 2px 0 rgba(0, 0, 0, 0.05)";
    }
  }

  lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

// Initialize tooltips and popovers
document.addEventListener("DOMContentLoaded", () => {
  // Set active nav link based on current page
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  initializeThemeToggle();
  initializeOfflineBanner();
  initializeCounters();
  if (currentPage === "index.html") {
    initializeOnboardingTour();
  }
});

function initializeThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.setAttribute("data-theme", savedTheme);

  if (toggle) {
    toggle.innerHTML =
      savedTheme === "dark"
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    toggle.addEventListener("click", () => {
      const isDark = document.body.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      document.body.setAttribute("data-theme", nextTheme);
      localStorage.setItem("theme", nextTheme);
      toggle.innerHTML =
        nextTheme === "dark"
          ? '<i class="fas fa-sun"></i>'
          : '<i class="fas fa-moon"></i>';
    });
  }
}

function initializeOfflineBanner() {
  const banner = document.createElement("div");
  banner.className = "offline-banner";
  banner.innerHTML =
    '<i class="fas fa-wifi"></i><span>You are offline. Showing cached data.</span>';
  document.body.appendChild(banner);

  function updateStatus() {
    if (!navigator.onLine) {
      banner.classList.add("show");
    } else {
      banner.classList.remove("show");
    }
  }

  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);
  updateStatus();
}

function initializeCounters() {
  const counters = document.querySelectorAll("[data-count]");
  counters.forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  });
}

function initializeOnboardingTour() {
  const tourSeen = localStorage.getItem("tourSeen");
  if (tourSeen) return;

  const overlay = document.createElement("div");
  overlay.className = "tour-overlay active";
  overlay.innerHTML = `
    <div class="tour-card">
      <h3>Welcome to EcoWaste</h3>
      <p>Quick 4-step tour to get you started.</p>
      <div class="tour-steps">
        <div class="tour-step"><span>1</span><div><strong>Find a Bin</strong><br/>Select your item type and get directions.</div></div>
        <div class="tour-step"><span>2</span><div><strong>Scan Waste</strong><br/>Upload or capture an image for detection.</div></div>
        <div class="tour-step"><span>3</span><div><strong>Earn Points</strong><br/>Get rewards and track impact.</div></div>
        <div class="tour-step"><span>4</span><div><strong>View Profile</strong><br/>History, badges, and rewards.</div></div>
      </div>
      <button class="btn btn-primary btn-block" id="tourDone">Got it</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const done = overlay.querySelector("#tourDone");
  done.addEventListener("click", () => {
    localStorage.setItem("tourSeen", "true");
    overlay.remove();
  });
}

// Utility functions
function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: "numeric", month: "short", day: "numeric" };
  return date.toLocaleDateString("en-US", options);
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

// Check if user is logged in
function requireAuth() {
  const currentUser = localStorage.getItem("currentUser");
  if (!currentUser) {
    showNotification("Please login to continue", "info");
    setTimeout(() => {
      location.href = "index.html";
      showAuthModal("login");
    }, 1000);
    return false;
  }
  return true;
}

// Loading spinner
function showLoading() {
  const loader = document.createElement("div");
  loader.id = "globalLoader";
  loader.innerHTML = `
        <div class="loader-overlay">
            <div class="loader-spinner">
                <i class="fas fa-circle-notch fa-spin"></i>
            </div>
        </div>
    `;
  document.body.appendChild(loader);
}

function hideLoading() {
  const loader = document.getElementById("globalLoader");
  if (loader) {
    loader.remove();
  }
}

// Add loader styles
const loaderStyle = document.createElement("style");
loaderStyle.textContent = `
    .loader-overlay {
        position: fixed;
        inset: 0;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
    }
    
    .loader-spinner {
        font-size: 3rem;
        color: var(--primary-color);
    }
`;
document.head.appendChild(loaderStyle);
