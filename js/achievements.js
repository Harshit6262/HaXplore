/**
 * Achievements & Badges System
 * Manages user achievements, badges, and milestones
 */

class AchievementsManager {
  constructor() {
    this.achievements = {
      recycler: {
        id: "recycler",
        name: "First Recycler",
        description: "Recycle your first item",
        icon: "♻️",
        unlocked: false,
        progress: 0,
        maxProgress: 1,
        date: null,
      },
      hundred_items: {
        id: "hundred_items",
        name: "Century Club",
        description: "Recycle 100 items",
        icon: "🌟",
        unlocked: false,
        progress: 0,
        maxProgress: 100,
        date: null,
      },
      thousand_items: {
        id: "thousand_items",
        name: "Millennium Master",
        description: "Recycle 1000 items",
        icon: "👑",
        unlocked: false,
        progress: 0,
        maxProgress: 1000,
        date: null,
      },
      carbon_hero: {
        id: "carbon_hero",
        name: "Carbon Hero",
        description: "Save 10 tonnes of CO₂",
        icon: "🌍",
        unlocked: false,
        progress: 0,
        maxProgress: 10000,
        date: null,
      },
      eco_warrior: {
        id: "eco_warrior",
        name: "Eco Warrior",
        description: "Save 100 tonnes of CO₂",
        icon: "⚔️",
        unlocked: false,
        progress: 0,
        maxProgress: 100000,
        date: null,
      },
      streak_week: {
        id: "streak_week",
        name: "Weekly Warrior",
        description: "Recycle for 7 consecutive days",
        icon: "📅",
        unlocked: false,
        progress: 0,
        maxProgress: 7,
        date: null,
      },
      streak_month: {
        id: "streak_month",
        name: "Monthly Master",
        description: "Recycle for 30 consecutive days",
        icon: "📆",
        unlocked: false,
        progress: 0,
        maxProgress: 30,
        date: null,
      },
      values_expert: {
        id: "values_expert",
        name: "Values Expert",
        description: "Earn ₹10,000 from recycling",
        icon: "💰",
        unlocked: false,
        progress: 0,
        maxProgress: 10000,
        date: null,
      },
      team_player: {
        id: "team_player",
        name: "Team Player",
        description: "Join a team and participate in team battles",
        icon: "👥",
        unlocked: false,
        progress: 0,
        maxProgress: 1,
        date: null,
      },
      social_butterfly: {
        id: "social_butterfly",
        name: "Social Butterfly",
        description: "Follow 10 other recyclers",
        icon: "🦋",
        unlocked: false,
        progress: 0,
        maxProgress: 10,
        date: null,
      },
      leaderboard_star: {
        id: "leaderboard_star",
        name: "Leaderboard Star",
        description: "Reach top 10 in global leaderboard",
        icon: "⭐",
        unlocked: false,
        progress: 0,
        maxProgress: 1,
        date: null,
      },
      voice_master: {
        id: "voice_master",
        name: "Voice Master",
        description: "Use voice commands 50 times",
        icon: "🎤",
        unlocked: false,
        progress: 0,
        maxProgress: 50,
        date: null,
      },
    };

    this.loadAchievements();
  }

  loadAchievements() {
    const saved = localStorage.getItem("achievements");
    if (saved) {
      this.achievements = JSON.parse(saved);
    }
  }

  saveAchievements() {
    localStorage.setItem("achievements", JSON.stringify(this.achievements));
  }

  unlockAchievement(achievementId) {
    if (
      this.achievements[achievementId] &&
      !this.achievements[achievementId].unlocked
    ) {
      this.achievements[achievementId].unlocked = true;
      this.achievements[achievementId].date = new Date().toISOString();
      this.saveAchievements();
      this.showNotification(this.achievements[achievementId]);
      return true;
    }
    return false;
  }

  updateProgress(achievementId, amount) {
    if (this.achievements[achievementId]) {
      this.achievements[achievementId].progress = Math.min(
        this.achievements[achievementId].progress + amount,
        this.achievements[achievementId].maxProgress,
      );

      // Check if achievement should be unlocked
      if (
        this.achievements[achievementId].progress >=
        this.achievements[achievementId].maxProgress
      ) {
        this.unlockAchievement(achievementId);
      }

      this.saveAchievements();
    }
  }

  showNotification(achievement) {
    const notification = document.createElement("div");
    notification.className = "achievement-notification";
    notification.innerHTML = `
            <div class="achievement-badge">
                <span class="badge-icon">${achievement.icon}</span>
                <span class="badge-name">${achievement.name}</span>
            </div>
            <p class="badge-description">${achievement.description}</p>
        `;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("show");
    }, 100);

    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }

  getUnlockedCount() {
    return Object.values(this.achievements).filter((a) => a.unlocked).length;
  }

  getTotalCount() {
    return Object.keys(this.achievements).length;
  }

  getAllAchievements() {
    return this.achievements;
  }

  getAchievementStats() {
    const achievements = Object.values(this.achievements);
    return {
      total: achievements.length,
      unlocked: achievements.filter((a) => a.unlocked).length,
      inProgress: achievements.filter((a) => !a.unlocked && a.progress > 0)
        .length,
      notStarted: achievements.filter((a) => !a.unlocked && a.progress === 0)
        .length,
    };
  }

  getRecentAchievements(count = 5) {
    return Object.values(this.achievements)
      .filter((a) => a.unlocked)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, count);
  }
}

// Global instance
const achievementsManager = new AchievementsManager();

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = AchievementsManager;
}
