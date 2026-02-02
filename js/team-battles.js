/**
 * Team Battles & Organization System
 * Manages team competitions, battles, and organizational challenges
 */

class TeamBattles {
  constructor() {
    this.teams = [
      {
        id: "team_1",
        name: "Green Warriors",
        icon: "🌿",
        members: 45,
        score: 8500,
        items: 1200,
        co2: 75.5,
        rank: 1,
        joinable: true,
        joined: false,
      },
      {
        id: "team_2",
        name: "Eco Crusaders",
        icon: "🌍",
        members: 38,
        score: 7800,
        items: 1050,
        co2: 66.3,
        rank: 2,
        joinable: true,
        joined: false,
      },
      {
        id: "team_3",
        name: "Planet Protectors",
        icon: "🛡️",
        members: 52,
        score: 9200,
        items: 1450,
        co2: 91.8,
        rank: 3,
        joinable: true,
        joined: false,
      },
      {
        id: "team_4",
        name: "Sustainability Squad",
        icon: "⚡",
        members: 33,
        score: 6900,
        items: 920,
        co2: 58.1,
        rank: 4,
        joinable: true,
        joined: false,
      },
    ];

    this.currentTeam = null;
    this.activeBattle = null;
    this.teamChallenges = [
      {
        id: "challenge_1",
        name: "February Collection Drive",
        description: "Collect as many items as possible this month",
        endDate: "2026-02-28",
        targetItems: 2000,
        currentItems: 1200,
        reward: "₹50,000 + 5000 points",
        participants: 127,
      },
      {
        id: "challenge_2",
        name: "Carbon Reduction Sprint",
        description: "Reduce CO₂ by 100 tonnes",
        endDate: "2026-02-20",
        targetCO2: 100,
        currentCO2: 65.5,
        reward: "Gold Badge + ₹25,000",
        participants: 95,
      },
      {
        id: "challenge_3",
        name: "New Member Onboarding",
        description: "Welcome and help 50 new recyclers",
        endDate: "2026-03-15",
        targetMembers: 50,
        currentMembers: 28,
        reward: "Leadership Badge + ₹30,000",
        participants: 42,
      },
    ];

    this.loadTeamData();
  }

  loadTeamData() {
    const saved = localStorage.getItem("teamData");
    if (saved) {
      const data = JSON.parse(saved);
      this.currentTeam = data.currentTeam;
      this.teams = data.teams || this.teams;
    }
  }

  saveTeamData() {
    localStorage.setItem(
      "teamData",
      JSON.stringify({
        currentTeam: this.currentTeam,
        teams: this.teams,
      }),
    );
  }

  joinTeam(teamId) {
    const team = this.teams.find((t) => t.id === teamId);
    if (team && !this.currentTeam) {
      team.members += 1;
      team.joined = true;
      this.currentTeam = team;
      this.saveTeamData();
      achievementsManager.unlockAchievement("team_player");
      return true;
    }
    return false;
  }

  leaveTeam() {
    if (this.currentTeam) {
      const team = this.teams.find((t) => t.id === this.currentTeam.id);
      if (team) {
        team.members -= 1;
        team.joined = false;
      }
      this.currentTeam = null;
      this.saveTeamData();
      return true;
    }
    return false;
  }

  getCurrentTeam() {
    return this.currentTeam;
  }

  getAllTeams() {
    return this.teams;
  }

  getAvailableTeams() {
    return this.teams.filter((t) => !t.joined);
  }

  startBattle(team1Id, team2Id) {
    const team1 = this.teams.find((t) => t.id === team1Id);
    const team2 = this.teams.find((t) => t.id === team2Id);

    if (team1 && team2) {
      this.activeBattle = {
        id: Date.now(),
        team1: { ...team1, currentScore: team1.score },
        team2: { ...team2, currentScore: team2.score },
        startDate: new Date(),
        duration: 7, // days
        status: "active",
      };
      return this.activeBattle;
    }
    return null;
  }

  getActiveBattle() {
    return this.activeBattle;
  }

  recordTeamActivity(itemsCount, co2Saved) {
    if (this.currentTeam) {
      this.currentTeam.score += itemsCount * 10 + co2Saved * 100;
      this.currentTeam.items += itemsCount;
      this.currentTeam.co2 += co2Saved;

      // Update in teams array
      const team = this.teams.find((t) => t.id === this.currentTeam.id);
      if (team) {
        team.score = this.currentTeam.score;
        team.items = this.currentTeam.items;
        team.co2 = this.currentTeam.co2;
      }

      this.saveTeamData();
    }
  }

  getTeamLeaderboard() {
    return this.teams
      .sort((a, b) => b.score - a.score)
      .map((team, index) => ({ ...team, rank: index + 1 }));
  }

  getTeamChallenges() {
    return this.teamChallenges;
  }

  getChallenge(challengeId) {
    return this.teamChallenges.find((c) => c.id === challengeId);
  }

  participateInChallenge(challengeId) {
    const challenge = this.getChallenge(challengeId);
    if (challenge) {
      challenge.participants += 1;
      return true;
    }
    return false;
  }

  updateChallengeProgress(challengeId, metric, amount) {
    const challenge = this.getChallenge(challengeId);
    if (challenge) {
      if (metric === "items") {
        challenge.currentItems = Math.min(
          challenge.currentItems + amount,
          challenge.targetItems,
        );
      } else if (metric === "co2") {
        challenge.currentCO2 = Math.min(
          challenge.currentCO2 + amount,
          challenge.targetCO2,
        );
      } else if (metric === "members") {
        challenge.currentMembers = Math.min(
          challenge.currentMembers + amount,
          challenge.targetMembers,
        );
      }
      return this.getChallengeProgress(challengeId);
    }
    return null;
  }

  getChallengeProgress(challengeId) {
    const challenge = this.getChallenge(challengeId);
    if (challenge) {
      if (challenge.targetItems) {
        return ((challenge.currentItems / challenge.targetItems) * 100).toFixed(
          1,
        );
      } else if (challenge.targetCO2) {
        return ((challenge.currentCO2 / challenge.targetCO2) * 100).toFixed(1);
      } else if (challenge.targetMembers) {
        return (
          (challenge.currentMembers / challenge.targetMembers) *
          100
        ).toFixed(1);
      }
    }
    return 0;
  }

  getTeamStats(teamId) {
    const team = this.teams.find((t) => t.id === teamId);
    if (team) {
      return {
        ...team,
        avgItemsPerMember: (team.items / team.members).toFixed(1),
        avgCO2PerMember: (team.co2 / team.members).toFixed(1),
        scorePerMember: (team.score / team.members).toFixed(0),
      };
    }
    return null;
  }
}

const teamBattles = new TeamBattles();
