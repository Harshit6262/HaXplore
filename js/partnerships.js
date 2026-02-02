/**
 * Partnership & Integration System
 * Manages payment apps, vendor discounts, and partnerships
 */

class PartnershipSystem {
  constructor() {
    this.paymentPartners = [
      {
        id: "partner_1",
        name: "Google Pay",
        icon: "🔵",
        commission: "2.5%",
        users: 12450,
        connected: false,
        features: [
          "Instant withdrawal",
          "Auto-transfer",
          "International support",
        ],
      },
      {
        id: "partner_2",
        name: "PayTm",
        icon: "🟡",
        commission: "2%",
        users: 18760,
        connected: false,
        features: ["Cashback offers", "Bill payments", "Recharge integration"],
      },
      {
        id: "partner_3",
        name: "PhonePe",
        icon: "🟣",
        commission: "2.5%",
        users: 15320,
        connected: false,
        features: ["Fast transfers", "Insurance coverage", "Rewards"],
      },
      {
        id: "partner_4",
        name: "Amazon Pay",
        icon: "🟠",
        commission: "3%",
        users: 9840,
        connected: false,
        features: ["Shopping credits", "Prime benefits", "Easy checkout"],
      },
    ];

    this.vendorDiscounts = [
      {
        id: "vendor_1",
        name: "EcoFriendly Store",
        discount: "20%",
        categories: ["Eco-products", "Sustainable goods"],
        pointsRequired: 5000,
        redeemed: 0,
        logo: "🌿",
      },
      {
        id: "vendor_2",
        name: "Green Energy Shop",
        discount: "15%",
        categories: ["Solar devices", "Energy products"],
        pointsRequired: 8000,
        redeemed: 0,
        logo: "⚡",
      },
      {
        id: "vendor_3",
        name: "Organic Supermarket",
        discount: "10%",
        categories: ["Organic food", "Wellness"],
        pointsRequired: 3000,
        redeemed: 0,
        logo: "🥬",
      },
      {
        id: "vendor_4",
        name: "Tech Recycling Pro",
        discount: "25%",
        categories: ["Refurbished devices", "Tech accessories"],
        pointsRequired: 10000,
        redeemed: 0,
        logo: "💻",
      },
    ];

    this.corporatePartners = [
      {
        id: "corp_1",
        name: "TechCorp India",
        industry: "Technology",
        employees: 5000,
        teamScore: 45000,
        status: "active",
        logo: "🏢",
      },
      {
        id: "corp_2",
        name: "GreenEnergy Ltd",
        industry: "Renewable Energy",
        employees: 2000,
        teamScore: 32000,
        status: "active",
        logo: "⚡",
      },
      {
        id: "corp_3",
        name: "EcoMart",
        industry: "Retail",
        employees: 8000,
        teamScore: 58000,
        status: "active",
        logo: "🛍️",
      },
    ];

    this.governmentIncentives = [
      {
        id: "incentive_1",
        program: "Swachh Bharat Mission",
        description: "National cleanliness drive bonus",
        bonus: "₹1000 + 100 extra points",
        eligibility: "Min 100 items recycled",
        claimed: false,
      },
      {
        id: "incentive_2",
        program: "Carbon Neutral Initiative",
        description: "Government CO₂ reduction incentive",
        bonus: "₹50 per tonne CO₂ saved",
        eligibility: "Verified CO₂ reduction",
        claimed: false,
      },
      {
        id: "incentive_3",
        program: "Youth Green Program",
        description: "Special incentives for users under 30",
        bonus: "₹500 bonus monthly",
        eligibility: "Age under 30",
        claimed: false,
      },
    ];

    this.loadPartnershipData();
  }

  loadPartnershipData() {
    const saved = localStorage.getItem("partnershipData");
    if (saved) {
      const data = JSON.parse(saved);
      this.paymentPartners = data.paymentPartners || this.paymentPartners;
      this.vendorDiscounts = data.vendorDiscounts || this.vendorDiscounts;
      this.governmentIncentives =
        data.governmentIncentives || this.governmentIncentives;
    }
  }

  savePartnershipData() {
    localStorage.setItem(
      "partnershipData",
      JSON.stringify({
        paymentPartners: this.paymentPartners,
        vendorDiscounts: this.vendorDiscounts,
        governmentIncentives: this.governmentIncentives,
      }),
    );
  }

  // Payment Partner Methods
  connectPaymentPartner(partnerId) {
    const partner = this.paymentPartners.find((p) => p.id === partnerId);
    if (partner) {
      partner.connected = true;
      this.savePartnershipData();
      return true;
    }
    return false;
  }

  disconnectPaymentPartner(partnerId) {
    const partner = this.paymentPartners.find((p) => p.id === partnerId);
    if (partner) {
      partner.connected = false;
      this.savePartnershipData();
      return true;
    }
    return false;
  }

  getPaymentPartners() {
    return this.paymentPartners;
  }

  getConnectedPartners() {
    return this.paymentPartners.filter((p) => p.connected);
  }

  // Vendor Discount Methods
  getVendorDiscounts() {
    return this.vendorDiscounts;
  }

  getVendorById(vendorId) {
    return this.vendorDiscounts.find((v) => v.id === vendorId);
  }

  redeemVendorDiscount(vendorId, userPoints) {
    const vendor = this.getVendorById(vendorId);
    if (vendor && userPoints >= vendor.pointsRequired) {
      vendor.redeemed += 1;
      this.savePartnershipData();
      return {
        success: true,
        discount: vendor.discount,
        code: `ECOBIN${Date.now()}`,
        pointsUsed: vendor.pointsRequired,
      };
    }
    return {
      success: false,
      message: "Insufficient points",
    };
  }

  // Corporate Partner Methods
  getCorporatePartners() {
    return this.corporatePartners;
  }

  getCorporateLeaderboard() {
    return this.corporatePartners
      .sort((a, b) => b.teamScore - a.teamScore)
      .map((corp, index) => ({ ...corp, rank: index + 1 }));
  }

  // Government Incentives Methods
  getGovernmentIncentives() {
    return this.governmentIncentives;
  }

  claimIncentive(incentiveId) {
    const incentive = this.governmentIncentives.find(
      (i) => i.id === incentiveId,
    );
    if (incentive && !incentive.claimed) {
      incentive.claimed = true;
      this.savePartnershipData();
      return {
        success: true,
        bonus: incentive.bonus,
        message: `Successfully claimed ${incentive.program}`,
      };
    }
    return {
      success: false,
      message: "Incentive already claimed or not eligible",
    };
  }

  getClaimedIncentives() {
    return this.governmentIncentives.filter((i) => i.claimed);
  }

  // Get all partnerships info
  getPartnershipStats() {
    return {
      totalPaymentPartners: this.paymentPartners.length,
      connectedPartners: this.getConnectedPartners().length,
      activeVendors: this.vendorDiscounts.length,
      corporatePartners: this.corporatePartners.length,
      totalUsers: this.paymentPartners.reduce((sum, p) => sum + p.users, 0),
      totalDiscounts: this.vendorDiscounts.reduce(
        (sum, v) => sum + v.redeemed,
        0,
      ),
      incentivesClaimed: this.getClaimedIncentives().length,
    };
  }

  // Search vendors
  searchVendors(query) {
    return this.vendorDiscounts.filter(
      (v) =>
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.categories.some((c) => c.toLowerCase().includes(query.toLowerCase())),
    );
  }

  // Get recommended vendors
  getRecommendedVendors(userPoints) {
    return this.vendorDiscounts
      .filter((v) => userPoints >= v.pointsRequired)
      .sort((a, b) => a.pointsRequired - b.pointsRequired)
      .slice(0, 5);
  }
}

const partnershipSystem = new PartnershipSystem();
