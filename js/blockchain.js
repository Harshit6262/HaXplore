/**
 * Blockchain & Certification System
 * Manages digital certificates, transaction ledger, and NFT achievements
 */

class BlockchainSystem {
  constructor() {
    this.certificates = [];
    this.transactionLedger = [];
    this.nftAchievements = [];
    this.walletBalance = 0;

    this.initializeSampleData();
    this.loadBlockchainData();
  }

  initializeSampleData() {
    this.certificates = [
      {
        id: "cert_001",
        type: "carbon_credit",
        amount: 5,
        date: "2026-01-15",
        verified: true,
        hash: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
        status: "completed",
      },
      {
        id: "cert_002",
        type: "recycling_certificate",
        items: 150,
        date: "2026-01-20",
        verified: true,
        hash: "bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq",
        status: "completed",
      },
    ];

    this.transactionLedger = [
      {
        id: "txn_001",
        timestamp: "2026-01-10T10:30:00",
        type: "recycle",
        items: 25,
        co2: 1.5,
        value: 250,
        wallet: "+250",
        status: "confirmed",
        hash: "abc123def456",
      },
      {
        id: "txn_002",
        timestamp: "2026-01-15T14:20:00",
        type: "carbon_credit",
        items: 0,
        co2: 5,
        value: 5000,
        wallet: "+5000",
        status: "confirmed",
        hash: "ghi789jkl012",
      },
      {
        id: "txn_003",
        timestamp: "2026-01-20T09:15:00",
        type: "reward_claim",
        items: 0,
        value: 1000,
        wallet: "+1000",
        status: "confirmed",
        hash: "mno345pqr678",
      },
    ];

    this.nftAchievements = [
      {
        id: "nft_001",
        name: "Century Club NFT",
        description: "Recycled 100 items",
        image: "🌟",
        mint_date: "2026-01-20",
        contract: "0x1234567890abcdef",
        rarity: "common",
        owned: false,
      },
      {
        id: "nft_002",
        name: "Carbon Hero NFT",
        description: "Saved 10 tonnes of CO₂",
        image: "🌍",
        mint_date: "2026-01-25",
        contract: "0xabcdef1234567890",
        rarity: "rare",
        owned: false,
      },
    ];

    this.walletBalance = 26500;
  }

  loadBlockchainData() {
    const saved = localStorage.getItem("blockchainData");
    if (saved) {
      const data = JSON.parse(saved);
      this.certificates = data.certificates || this.certificates;
      this.transactionLedger = data.transactionLedger || this.transactionLedger;
      this.nftAchievements = data.nftAchievements || this.nftAchievements;
      this.walletBalance = data.walletBalance || this.walletBalance;
    }
  }

  saveBlockchainData() {
    localStorage.setItem(
      "blockchainData",
      JSON.stringify({
        certificates: this.certificates,
        transactionLedger: this.transactionLedger,
        nftAchievements: this.nftAchievements,
        walletBalance: this.walletBalance,
      }),
    );
  }

  generateCertificate(type, amount, items = 0) {
    const certificate = {
      id: `cert_${Date.now()}`,
      type: type, // 'carbon_credit' or 'recycling_certificate'
      amount: amount,
      items: items,
      date: new Date().toISOString().split("T")[0],
      verified: true,
      hash: this.generateBlockHash(),
      status: "completed",
    };

    this.certificates.push(certificate);
    this.saveBlockchainData();

    return certificate;
  }

  recordTransaction(type, items, co2, value) {
    const transaction = {
      id: `txn_${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: type, // 'recycle', 'carbon_credit', 'reward_claim'
      items: items,
      co2: co2,
      value: value,
      wallet: `+${value}`,
      status: "confirmed",
      hash: this.generateBlockHash(),
    };

    this.transactionLedger.push(transaction);
    this.walletBalance += value;
    this.saveBlockchainData();

    return transaction;
  }

  getTransactionHistory(limit = 10) {
    return this.transactionLedger
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }

  getTransactionDetails(txnId) {
    return this.transactionLedger.find((t) => t.id === txnId);
  }

  verifyCertificate(certificateId) {
    const cert = this.certificates.find((c) => c.id === certificateId);
    if (cert) {
      cert.verified = true;
      this.saveBlockchainData();
      return true;
    }
    return false;
  }

  getCertificates() {
    return this.certificates;
  }

  getCertificateById(certId) {
    return this.certificates.find((c) => c.id === certId);
  }

  mintNFT(nftId) {
    const nft = this.nftAchievements.find((n) => n.id === nftId);
    if (nft && !nft.owned) {
      nft.owned = true;
      nft.mint_date = new Date().toISOString().split("T")[0];
      this.saveBlockchainData();
      return true;
    }
    return false;
  }

  getNFTAchievements() {
    return this.nftAchievements;
  }

  getOwnedNFTs() {
    return this.nftAchievements.filter((n) => n.owned);
  }

  getWalletBalance() {
    return this.walletBalance;
  }

  getWalletAddress() {
    return "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh";
  }

  withdrawRewards(amount) {
    if (amount <= this.walletBalance) {
      this.walletBalance -= amount;
      this.recordTransaction("withdrawal", 0, 0, -amount);
      return {
        success: true,
        message: `Successfully withdrew ₹${amount}`,
        newBalance: this.walletBalance,
      };
    }
    return {
      success: false,
      message: "Insufficient balance",
    };
  }

  generateBlockHash() {
    return "bc1q" + Math.random().toString(16).substr(2, 39);
  }

  getBlockchainStats() {
    return {
      totalTransactions: this.transactionLedger.length,
      totalValue: this.transactionLedger.reduce((sum, t) => sum + t.value, 0),
      totalItems: this.transactionLedger.reduce((sum, t) => sum + t.items, 0),
      totalCO2: this.transactionLedger.reduce((sum, t) => sum + t.co2, 0),
      walletBalance: this.walletBalance,
      ownedNFTs: this.nftAchievements.filter((n) => n.owned).length,
      certificates: this.certificates.length,
    };
  }

  verifyTransaction(txnId) {
    const transaction = this.getTransactionDetails(txnId);
    if (transaction) {
      return {
        valid: true,
        transaction: transaction,
        confirmations: Math.floor(Math.random() * 100) + 1,
        timestamp: new Date().toISOString(),
      };
    }
    return { valid: false };
  }
}

const blockchainSystem = new BlockchainSystem();
