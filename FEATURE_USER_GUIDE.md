# 🎓 FEATURE USER GUIDE - Quick Start

**All 12 Features Explained with Examples**

---

## 🏆 1. Achievements & Badges

### What It Does

Tracks your recycling milestones and unlocks badges automatically.

### How to Use

1. Go to **achievements.html** page
2. See all 12 available badges
3. Progress bars show your completion
4. Badges unlock automatically as you recycle

### Example Badges

- ♻️ **First Recycler** - Recycle 1 item (AUTO UNLOCK)
- 🌟 **Century Club** - Recycle 100 items
- 👑 **Millennium Master** - Recycle 1000 items
- 🌍 **Carbon Hero** - Save 10 tonnes CO₂
- ⚔️ **Eco Warrior** - Save 100 tonnes CO₂

### Console Usage

```javascript
achievementsManager.unlockAchievement("hundred_items");
achievementsManager.updateProgress("carbon_hero", 5); // +5 tonnes
achievementsManager.getUnlockedCount(); // Returns: 3
```

---

## 📊 2. Analytics Dashboard

### What It Does

Shows real-time statistics about your recycling impact.

### How to Use

1. Go to **analytics.html** page
2. See key metrics at top (items, CO₂, value, points)
3. View 30-day trend charts
4. Export data as CSV or PDF
5. See waste distribution by type

### Key Metrics

- **Total Items:** 2847
- **CO₂ Saved:** 45.2 tonnes
- **Total Value:** ₹524,000
- **Points Earned:** 524,000
- **Car Trips Prevented:** 10
- **Trees Saved:** 2150

### Console Usage

```javascript
analyticsDashboard.recordRecycling(10, 0.5, 500, 5000);
analyticsDashboard.getStatistics();
analyticsDashboard.exportToCSV();
analyticsDashboard.exportToPDF();
```

---

## 🔍 3. Advanced Search & Filtering

### What It Does

Find recycling facilities with advanced filters.

### How to Use

```javascript
// Find nearby facilities (within 2 km)
advancedSearch.filterByDistance(2);

// Find facilities with high capacity
advancedSearch.filterByCapacity(80);

// Find facilities for specific waste type
advancedSearch.filterByWasteType("plastic");

// Advanced filter with multiple criteria
advancedSearch.advancedFilter({
  distance: 5,
  capacity: 70,
  wasteType: "metal",
  sort: "rating",
});

// Save favorite facility
advancedSearch.saveFacility(1);

// See recent searches
advancedSearch.getRecentSearches();
```

---

## 👥 4. Social Profiles & Following

### What It Does

Connect with other recyclers, share achievements, build community.

### How to Use

1. Go to **community.html** page
2. **Browse Users Tab** - See all recyclers
3. **+ Follow** to add to your network
4. **Following Tab** - See who you follow
5. **Recommended Tab** - Get friend suggestions

### Example Users

- Aarav Singh - 450 items recycled, 78.5T CO₂
- Priya Sharma - 380 items recycled, 56.2T CO₂
- Rohit Patel - 320 items recycled, 45.3T CO₂

### Console Usage

```javascript
socialSystem.followUser("user_1");
socialSystem.getFollowing(); // See who you follow
socialSystem.shareAchievement("recycler"); // Share badge
socialSystem.getUserById("user_1"); // Get user profile
```

---

## ⚔️ 5. Team Battles

### What It Does

Join teams, compete in challenges, earn rewards together.

### How to Use

1. Go to **team-battles.html** page
2. Choose a team and click **"Join Team"**
3. Team members are displayed
4. See **3 Active Challenges** with progress
5. View **Team Leaderboard** at bottom

### Teams Available

| Team                 | Icon | Members | Score |
| -------------------- | ---- | ------- | ----- |
| Green Warriors       | 🌿   | 45      | 8500  |
| Eco Crusaders        | 🌍   | 38      | 7800  |
| Planet Protectors    | 🛡️   | 52      | 9200  |
| Sustainability Squad | ⚡   | 33      | 6900  |

### Active Challenges

1. **February Collection Drive** - Collect 2000 items, Win ₹50,000
2. **Carbon Reduction Sprint** - Save 100 tonnes CO₂, Win Gold Badge
3. **New Member Onboarding** - Welcome 50 new recyclers, Win Leadership Badge

### Console Usage

```javascript
teamBattles.joinTeam("team_1"); // Join team
teamBattles.recordTeamActivity(25, 1.5); // Record contribution
teamBattles.getTeamLeaderboard(); // See rankings
teamBattles.getChallengeProgress("challenge_1"); // See progress %
```

---

## ⛓️ 6. Blockchain & Certificates

### What It Does

Get digital certificates for your recycling and earn NFT achievements.

### How to Use

1. Earn items/CO₂ credits
2. System automatically generates certificates
3. View transaction history
4. Withdraw rewards to wallet
5. Mint NFT achievements

### Digital Certificates

- 🎖️ **Recycling Certificates** - Proof of items recycled
- 🌿 **Carbon Credits** - Proof of CO₂ reduced

### NFT Achievements

- Century Club NFT - Common rarity
- Carbon Hero NFT - Rare rarity

### Console Usage

```javascript
blockchainSystem.generateCertificate("carbon_credit", 5);
blockchainSystem.recordTransaction("recycle", 25, 1.5, 250);
blockchainSystem.getTransactionHistory(); // See ledger
blockchainSystem.mintNFT("nft_001"); // Create NFT
blockchainSystem.getWalletBalance(); // Check balance (₹26500)
blockchainSystem.withdrawRewards(5000); // Withdraw ₹5000
```

---

## 🤝 7. Partnership & Integration

### What It Does

Connect with payment apps, get vendor discounts, claim government rewards.

### Payment Partners (Withdraw Rewards)

- 🔵 **Google Pay** - 2.5% commission
- 🟡 **PayTm** - 2% commission
- 🟣 **PhonePe** - 2.5% commission
- 🟠 **Amazon Pay** - 3% commission

### Vendor Discounts

- 🌿 **EcoFriendly Store** - 20% off (5000 points)
- ⚡ **Green Energy Shop** - 15% off (8000 points)
- 🥬 **Organic Supermarket** - 10% off (3000 points)
- 💻 **Tech Recycling Pro** - 25% off (10000 points)

### Government Incentives

- **Swachh Bharat Mission** - ₹1000 + 100 points
- **Carbon Neutral Initiative** - ₹50 per tonne CO₂
- **Youth Green Program** - ₹500 bonus monthly (under 30)

### Console Usage

```javascript
partnershipSystem.connectPaymentPartner("partner_1");
partnershipSystem.getRecommendedVendors(5000); // Get discounts you can use
partnershipSystem.redeemVendorDiscount("vendor_1", 5000);
partnershipSystem.claimIncentive("incentive_1");
```

---

## 🗺️ 8. Advanced Map Features

### What It Does

See heatmaps of busy areas, check bin availability by time, optimize routes.

### Heatmap Zones

Shows which areas have most recycling activity:

- Downtown: 95% busy
- Suburbs: 78% busy
- North Delhi: 65% busy
- South Delhi: 82% busy
- West Delhi: 72% busy

### Time-Based Availability

Check if bins are free or full at specific times:

- **8:00 AM** - Usually free
- **12:00 PM** - Moderately busy
- **6:00 PM** - Often full
- **10:00 PM** - Getting empty again

### Route Optimization

- Calculates shortest distance using GPS
- Shows 5-6 step-by-step directions
- Provides 3 alternative routes
- Includes traffic recommendations

### Console Usage

```javascript
advancedMapFeatures.getHeatmapData(); // Get all heatmaps
advancedMapFeatures.getPredictedAvailability(1, "12:00"); // Check if full
advancedMapFeatures.getBestTimeToVisit(1); // Get best time (8:00 AM)
advancedMapFeatures.optimizeRoute(28.6139, 77.209, 28.5355, 77.391);
advancedMapFeatures.getNearbyBinsWithStatus(28.6139, 77.209, 5); // Within 5km
```

---

## 🥽 9. AR Features

### What It Does

See recycling bins in AR, visualize environmental impact, learn through AR education.

### AR Features

1. **Virtual Bin Overlay** - See bins in AR camera view
2. **CO₂ Impact Viz** - See trees growing as you recycle
3. **Educational Modules** - Learn about different waste types

### Educational Modules

1. 📚 **Plastic Recycling Guide** - 5 min (video + quiz)
2. ⚙️ **Metal Recycling** - 4 min (video + quiz)
3. 💻 **E-waste Management** - 6 min (video + quiz)
4. 🌿 **Organic Waste** - 5 min (video + quiz)

### Material Identification

Point camera at item → AI detects material → Shows disposal instructions

### Console Usage

```javascript
arFeatures.startARSession("bin"); // Start AR bin detection
arFeatures.detectNearbyBins(28.6139, 77.209); // Find bins nearby
arFeatures.visualizeCO2Impact(45.2); // Show 2150 trees, 10 car trips
arFeatures.startEducationalModule("edu_1"); // Start Plastic guide
arFeatures.identifyMaterial(imageData); // Detect waste type
```

---

## 🤖 10. AI/ML Recommendations

### What It Does

Classify waste automatically, get personalized suggestions, predict your behavior.

### Waste Classification

Point camera at waste → AI identifies material and recycling method

### Smart Recommendations

Get 4 types of suggestions:

1. **You might recycle...** - Predict what you'll recycle next
2. **Your pattern...** - Insights about your habits
3. **Best facility for you** - Personalized facility
4. **Complete this challenge** - Tailored challenges

### Personalized Insights

- Your most recycled material
- Best time to recycle
- How you compare to others
- Your trending impact

### Value Estimation

```javascript
// Estimate value of items
aiRecommendations.estimateItemValue("plastic");
// Returns: ₹1-10, avg ₹5, 80% confidence

aiRecommendations.estimateItemValue("electronics");
// Returns: ₹100-5000, avg ₹1000, 75% confidence
```

### Console Usage

```javascript
aiRecommendations.classifyWaste(imageData); // Detect waste type
aiRecommendations.getSmartRecommendations(); // Get suggestions
aiRecommendations.predictUserBehavior(); // Predict next recycle time
aiRecommendations.getPersonalizedInsights(); // Your performance insights
aiRecommendations.estimateItemValue("plastic"); // Check value
```

---

## 📧 11. Notifications

### What It Does

Get email updates, reminders, achievement alerts, and community news.

### Notification Types

**1. Weekly Digest** 📊

- Your weekly recycling stats
- Items, CO₂, value, points
- Your rank and next target

**2. Challenge Reminders** ⏰

- "Challenge ending in 3 days!"
- Progress percentage
- Rewards available

**3. Achievement Alerts** 🎉

- "Century Club unlocked!"
- Share achievement
- Next milestone

**4. Community Updates** 👥

- Top contributors this week
- Trending materials
- Community milestones

**5. Special Offers** 🎁

- Vendor discounts you can use
- Partnership promotions
- Limited-time deals

### Delivery Channels

- ✉️ **Email** - Detailed reports
- 📱 **Push** - Mobile notifications
- 💬 **SMS** - Quick alerts
- 🔔 **In-App** - Immediate notifications

### Console Usage

```javascript
notificationsSystem.createNotification(
  "achievement",
  "Century Club!",
  "You unlocked the Century Club badge!",
);

notificationsSystem.getWeeklyDigest(); // Generate weekly email
notificationsSystem.generateWeeklyDigest(); // Email template
notificationsSystem.updateEmailPreference("weeklyDigest", true);
notificationsSystem.getUnreadNotifications(); // See unread
```

---

## 🎤 12. Voice Assistant

### What It Does

Control app with voice commands and hear audio guidance.

### Voice Commands

1. **"Find bins"** → Opens Bin Finder
2. **"Scan waste"** → Opens Scanner
3. **"Profile"** → Opens Your Profile
4. **"Leaderboard"** → Opens Rankings
5. **"Help"** → Voice guide

### How to Use

- **Click microphone button** in navbar
- **OR press SPACEBAR** to start listening
- **Say a command** (see above)
- **Hear response** via speaker

### Features

- ✅ Continuous listening during recording
- ✅ Automatic transcription
- ✅ Voice feedback
- ✅ SPACEBAR shortcut

### Console Usage

```javascript
voiceAssistant.startListening(); // Start microphone
voiceAssistant.speak("Thank you for recycling!"); // Text to speech
voiceAssistant.handleVoiceCommand("find bins"); // Process command
```

---

## 🎯 Complete User Journey Example

### Day 1 - Get Started

1. Open **achievements.html** → See badges to unlock
2. Go **bin-finder.html** → Find nearest bin
3. Recycle items → Achievement unlocks! 🎉

### Week 1

1. Check **analytics.html** → See impact (10 items, 1.5T CO₂)
2. Visit **community.html** → Follow 3 friends
3. Go to **team-battles.html** → Join a team

### Month 1

1. **Advanced Search** → Find best facilities
2. **Blockchain** → Check wallet (₹500 earned)
3. **Partnerships** → Redeem vendor discount
4. **Social** → Share achievements

### Ongoing

- Listen to **Voice Assistant** commands
- Get **Notifications** weekly
- Check **AR Education** modules
- Review **AI Recommendations**
- Compete in **Team Challenges**

---

## 📞 Troubleshooting

### Voice Not Working?

- ✅ Chrome, Firefox, Edge recommended
- ⚠️ Limited support on Safari
- ✅ Microphone permission granted?

### Charts Not Showing?

- ✅ Check if analytics.js loaded
- ✅ Refresh page
- ✅ Check browser console for errors

### Data Not Saving?

- ✅ localStorage might be disabled
- ✅ Check private/incognito mode
- ✅ Clear cache and reload

### Features Not Loading?

- ✅ All JavaScript files in js/ folder?
- ✅ Scripts loaded in correct order?
- ✅ No console errors?

---

## 🚀 Quick Reference

| Feature      | Page              | Command                 |
| ------------ | ----------------- | ----------------------- |
| Achievements | achievements.html | `achievementsManager.*` |
| Analytics    | analytics.html    | `analyticsDashboard.*`  |
| Search       | -                 | `advancedSearch.*`      |
| Social       | community.html    | `socialSystem.*`        |
| Teams        | team-battles.html | `teamBattles.*`         |
| Blockchain   | -                 | `blockchainSystem.*`    |
| Partners     | -                 | `partnershipSystem.*`   |
| Maps         | -                 | `advancedMapFeatures.*` |
| AR           | -                 | `arFeatures.*`          |
| AI           | -                 | `aiRecommendations.*`   |
| Alerts       | -                 | `notificationsSystem.*` |
| Voice        | navbar            | `voiceAssistant.*`      |

---

## 💡 Pro Tips

1. **Join a team early** - Get bonus points
2. **Enable notifications** - Never miss challenges
3. **Follow top recyclers** - Get inspired
4. **Check map availability** - Visit during off-peak times
5. **Use voice commands** - Hands-free operation
6. **Redeem vendors early** - Popular discounts sell out
7. **Share achievements** - Get followers!

---

**Happy recycling! 🌍♻️**

For technical details, see **ALL_FEATURES_COMPLETE.md**
