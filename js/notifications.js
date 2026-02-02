/**
 * Notifications & Email System
 * Email digests, challenge reminders, achievement alerts
 */

class NotificationsSystem {
  constructor() {
    this.notifications = [];
    this.emailPreferences = {
      weeklyDigest: true,
      challengeReminders: true,
      achievementAlerts: true,
      communityUpdates: true,
      specialOffers: true,
    };

    this.emailTemplates = {
      weeklyDigest: {
        subject: "📊 Your Weekly Recycling Report",
        type: "digest",
      },
      challengeReminder: {
        subject: "⏰ Challenge Ending Soon!",
        type: "reminder",
      },
      achievementUnlock: {
        subject: "🎉 Achievement Unlocked!",
        type: "alert",
      },
      communityUpdate: {
        subject: "👥 Community Update",
        type: "update",
      },
      specialOffer: {
        subject: "🎁 Exclusive Offer Just For You",
        type: "offer",
      },
    };

    this.notificationChannels = ["email", "push", "sms", "in-app"];
    this.notificationQueue = [];
    this.loadNotifications();
  }

  loadNotifications() {
    const saved = localStorage.getItem("notifications");
    if (saved) {
      const data = JSON.parse(saved);
      this.notifications = data.notifications || this.notifications;
      this.emailPreferences = data.emailPreferences || this.emailPreferences;
    }
  }

  saveNotifications() {
    localStorage.setItem(
      "notifications",
      JSON.stringify({
        notifications: this.notifications,
        emailPreferences: this.emailPreferences,
      }),
    );
  }

  // Create and send notification
  createNotification(type, title, message, data = {}) {
    const notification = {
      id: `notif_${Date.now()}`,
      type: type,
      title: title,
      message: message,
      data: data,
      timestamp: new Date().toISOString(),
      read: false,
      channels: this.selectChannels(type),
    };

    this.notifications.push(notification);
    this.sendNotification(notification);
    this.saveNotifications();

    return notification;
  }

  sendNotification(notification) {
    // Simulate sending through multiple channels
    notification.channels.forEach((channel) => {
      this.sendViaChannel(channel, notification);
    });
  }

  sendViaChannel(channel, notification) {
    switch (channel) {
      case "email":
        this.sendEmail(notification);
        break;
      case "push":
        this.sendPushNotification(notification);
        break;
      case "sms":
        this.sendSMS(notification);
        break;
      case "in-app":
        this.showInAppNotification(notification);
        break;
    }
  }

  sendEmail(notification) {
    console.log(`📧 Email sent: ${notification.title}`);
    return {
      channel: "email",
      status: "sent",
      timestamp: new Date().toISOString(),
    };
  }

  sendPushNotification(notification) {
    console.log(`📱 Push notification: ${notification.title}`);
    return {
      channel: "push",
      status: "sent",
      timestamp: new Date().toISOString(),
    };
  }

  sendSMS(notification) {
    console.log(`💬 SMS sent: ${notification.title}`);
    return {
      channel: "sms",
      status: "sent",
      timestamp: new Date().toISOString(),
    };
  }

  showInAppNotification(notification) {
    console.log(`🔔 In-app notification: ${notification.title}`);
    return {
      channel: "in-app",
      status: "displayed",
      timestamp: new Date().toISOString(),
    };
  }

  selectChannels(notificationType) {
    const channels = [];

    if (this.emailPreferences.weeklyDigest && notificationType === "digest") {
      channels.push("email");
    }
    if (
      this.emailPreferences.challengeReminders &&
      notificationType === "reminder"
    ) {
      channels.push("email", "push", "sms");
    }
    if (
      this.emailPreferences.achievementAlerts &&
      notificationType === "achievement"
    ) {
      channels.push("email", "push", "in-app");
    }
    if (
      this.emailPreferences.communityUpdates &&
      notificationType === "community"
    ) {
      channels.push("email", "push");
    }
    if (this.emailPreferences.specialOffers && notificationType === "offer") {
      channels.push("email", "push", "sms");
    }

    return channels.length > 0 ? channels : ["in-app"];
  }

  // Weekly Digest Email
  generateWeeklyDigest() {
    const stats = analyticsDashboard.getStatistics();
    const achievements = achievementsManager.getRecentAchievements(3);

    return {
      template: "weeklyDigest",
      subject: "📊 Your Weekly Recycling Report - Feb 2-8, 2026",
      content: {
        greeting: `Hi ${socialSystem.currentUser.name}!`,
        summary: {
          itemsRecycled: 47,
          co2Saved: 2.8,
          valueEarned: 470,
          pointsEarned: 4700,
          comparison: "+15% vs last week",
        },
        topPerformance: "You recycled most on Wednesday!",
        achievements: achievements,
        challenges: teamBattles.getTeamChallenges().slice(0, 2),
        leaderboardRank: "#47 (↑5 from last week)",
        nextWeekTarget: "50 items",
        callToAction: "Keep up the great work!",
      },
    };
  }

  // Challenge Reminder Email
  generateChallengeReminder(challengeId) {
    const challenge = teamBattles.getChallenge(challengeId);

    return {
      template: "challengeReminder",
      subject: `⏰ "${challenge.name}" Ends in 3 Days!`,
      content: {
        greeting: "Don't miss out!",
        challengeName: challenge.name,
        daysRemaining: 3,
        progress: teamBattles.getChallengeProgress(challengeId) + "%",
        reward: challenge.reward,
        participants: challenge.participants,
        urgency: "Complete your contribution today!",
        callToAction: "Open the challenge →",
      },
    };
  }

  // Achievement Alert Email
  generateAchievementAlert(achievementId) {
    const achievement = achievementsManager.achievements[achievementId];

    return {
      template: "achievementUnlock",
      subject: `🎉 Achievement Unlocked: ${achievement.name}!`,
      content: {
        icon: achievement.icon,
        title: achievement.name,
        description: achievement.description,
        reward: "+500 points",
        unlockDate: new Date().toLocaleDateString(),
        nextMilestone: "Earn 2 more to unlock Master status!",
        shareMessage: "Share your achievement →",
      },
    };
  }

  // Community Update Email
  generateCommunityUpdate() {
    return {
      template: "communityUpdate",
      subject: "👥 Community Highlights - This Week",
      content: {
        newMembers: 127,
        topContributors: socialSystem.getOtherUsers().slice(0, 3),
        communityMilestone: "1,247 active members!",
        trending: {
          material: "Metal recycling",
          facility: "Central Bin Hub",
          achievement: "Eco Warrior",
        },
      },
    };
  }

  // Special Offer Email
  generateSpecialOffer() {
    const vendors = partnershipSystem.getRecommendedVendors(
      socialSystem.currentUser.points,
    );

    return {
      template: "specialOffer",
      subject: "🎁 Exclusive Offers - Use Your Points Today!",
      content: {
        greeting: `Hi ${socialSystem.currentUser.name}!`,
        currentPoints: socialSystem.currentUser.points,
        topOffers: vendors.slice(0, 3),
        limitedTime: "48 hours only",
        callToAction: "Redeem now →",
      },
    };
  }

  // Get unread notifications
  getUnreadNotifications() {
    return this.notifications.filter((n) => !n.read).reverse();
  }

  // Mark as read
  markAsRead(notificationId) {
    const notif = this.notifications.find((n) => n.id === notificationId);
    if (notif) {
      notif.read = true;
      this.saveNotifications();
      return true;
    }
    return false;
  }

  // Get notification history
  getNotificationHistory(limit = 20) {
    return this.notifications.slice(-limit).reverse();
  }

  // Update preferences
  updateEmailPreference(key, value) {
    if (this.emailPreferences.hasOwnProperty(key)) {
      this.emailPreferences[key] = value;
      this.saveNotifications();
      return true;
    }
    return false;
  }

  getEmailPreferences() {
    return this.emailPreferences;
  }

  // Clear old notifications
  clearOldNotifications(daysOld = 30) {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);

    this.notifications = this.notifications.filter(
      (n) => new Date(n.timestamp) > cutoffDate,
    );

    this.saveNotifications();
  }

  // Get notification stats
  getNotificationStats() {
    return {
      total: this.notifications.length,
      unread: this.getUnreadNotifications().length,
      byType: {
        digest: this.notifications.filter((n) => n.type === "digest").length,
        reminder: this.notifications.filter((n) => n.type === "reminder")
          .length,
        achievement: this.notifications.filter((n) => n.type === "achievement")
          .length,
        community: this.notifications.filter((n) => n.type === "community")
          .length,
        offer: this.notifications.filter((n) => n.type === "offer").length,
      },
    };
  }

  // Schedule notifications
  scheduleNotification(type, title, message, data, scheduledTime) {
    const notification = {
      ...this.createNotification(type, title, message, data),
      scheduled: true,
      scheduledTime: scheduledTime,
    };

    return notification;
  }
}

const notificationsSystem = new NotificationsSystem();
