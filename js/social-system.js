/**
 * Social System - User Profiles and Following
 * Manages user profiles, following, and social interactions
 */

class SocialSystem {
  constructor() {
    this.currentUser = {
      id: "user_123",
      username: "eco_warrior",
      name: "Your Name",
      bio: "Passionate about environmental sustainability",
      avatar: "👤",
      followers: 127,
      following: 45,
      itemsRecycled: 342,
      co2Saved: 15.8,
      achievements: 8,
      joinDate: "2025-06-15",
      points: 34200,
      streak: 12,
    };

    this.otherUsers = [
      {
        id: "user_1",
        username: "aarav_singh",
        name: "Aarav Singh",
        bio: "Environmental activist",
        avatar: "👨‍💼",
        followers: 450,
        following: 200,
        itemsRecycled: 1250,
        co2Saved: 78.5,
        achievements: 12,
        points: 125000,
        isFollowing: false,
      },
      {
        id: "user_2",
        username: "priya_sharma",
        name: "Priya Sharma",
        bio: "Sustainability researcher",
        avatar: "👩‍💼",
        followers: 380,
        following: 150,
        itemsRecycled: 890,
        co2Saved: 56.2,
        achievements: 11,
        points: 89000,
        isFollowing: false,
      },
      {
        id: "user_3",
        username: "rohit_patel",
        name: "Rohit Patel",
        bio: "Green living enthusiast",
        avatar: "👨‍🔬",
        followers: 320,
        following: 180,
        itemsRecycled: 720,
        co2Saved: 45.3,
        achievements: 10,
        points: 72000,
        isFollowing: false,
      },
      {
        id: "user_4",
        username: "neha_gupta",
        name: "Neha Gupta",
        bio: "Eco-friendly lifestyle blogger",
        avatar: "👩‍🎓",
        followers: 290,
        following: 120,
        itemsRecycled: 650,
        co2Saved: 41.0,
        achievements: 9,
        points: 65000,
        isFollowing: false,
      },
      {
        id: "user_5",
        username: "arjun_verma",
        name: "Arjun Verma",
        bio: "Climate change advocate",
        avatar: "👨‍🌾",
        followers: 270,
        following: 160,
        itemsRecycled: 580,
        co2Saved: 36.5,
        achievements: 8,
        points: 58000,
        isFollowing: false,
      },
    ];

    this.userFeed = [];
    this.loadSocialData();
  }

  loadSocialData() {
    const saved = localStorage.getItem("socialData");
    if (saved) {
      const data = JSON.parse(saved);
      this.currentUser = { ...this.currentUser, ...data.currentUser };
      this.otherUsers = data.otherUsers || this.otherUsers;
    }
  }

  saveSocialData() {
    localStorage.setItem(
      "socialData",
      JSON.stringify({
        currentUser: this.currentUser,
        otherUsers: this.otherUsers,
      }),
    );
  }

  followUser(userId) {
    const user = this.otherUsers.find((u) => u.id === userId);
    if (user && !user.isFollowing) {
      user.isFollowing = true;
      user.followers += 1;
      this.currentUser.following += 1;
      this.saveSocialData();
      achievementsManager.updateProgress("social_butterfly", 1);
      return true;
    }
    return false;
  }

  unfollowUser(userId) {
    const user = this.otherUsers.find((u) => u.id === userId);
    if (user && user.isFollowing) {
      user.isFollowing = false;
      user.followers -= 1;
      this.currentUser.following -= 1;
      this.saveSocialData();
      return true;
    }
    return false;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  getOtherUsers() {
    return this.otherUsers;
  }

  getUserById(userId) {
    return this.otherUsers.find((u) => u.id === userId);
  }

  getFollowing() {
    return this.otherUsers.filter((u) => u.isFollowing);
  }

  searchUsers(query) {
    return this.otherUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.username.toLowerCase().includes(query.toLowerCase()),
    );
  }

  getRecommendedUsers(count = 5) {
    return this.otherUsers
      .filter((u) => !u.isFollowing)
      .sort((a, b) => b.followers - a.followers)
      .slice(0, count);
  }

  shareAchievement(achievementId) {
    const achievement = achievementsManager.achievements[achievementId];
    return {
      text: `🎉 Just unlocked "${achievement.name}" badge! ${achievement.icon} #EcoWarrior #SmartBin`,
      platforms: ["Twitter", "Facebook", "WhatsApp", "LinkedIn"],
    };
  }

  addActivityToFeed(activity) {
    this.userFeed.push({
      id: Date.now(),
      type: activity.type, // 'achievement', 'milestone', 'action'
      text: activity.text,
      timestamp: new Date(),
      likes: 0,
      comments: [],
    });
  }

  getUserActivity(userId) {
    const user = this.otherUsers.find((u) => u.id === userId);
    return {
      user,
      activities: [
        {
          type: "recycled",
          text: `Recycled 50 items`,
          timestamp: "2 hours ago",
        },
        {
          type: "achievement",
          text: `Unlocked Century Club badge`,
          timestamp: "5 hours ago",
        },
        {
          type: "ranking",
          text: `Reached #8 in leaderboard`,
          timestamp: "1 day ago",
        },
      ],
    };
  }

  getUserStats(userId) {
    const user =
      this.otherUsers.find((u) => u.id === userId) || this.currentUser;
    return {
      user,
      stats: {
        itemsPerMonth: Math.round(user.itemsRecycled / 10),
        co2PerMonth: (user.co2Saved / 10).toFixed(1),
        engagementScore: user.followers + user.achievements * 10,
        impactRank: "Top 5%",
      },
    };
  }
}

const socialSystem = new SocialSystem();
