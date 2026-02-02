// ===== VOICE ASSISTANCE =====

class VoiceAssistant {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("Speech Recognition not supported");
      return;
    }

    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = "en-US";

    this.recognition.onstart = () => {
      this.isListening = true;
      this.updateVoiceUI(true);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.updateVoiceUI(false);
    };

    this.recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      if (event.results[event.results.length - 1].isFinal) {
        this.handleVoiceCommand(transcript.toLowerCase());
      }
    };

    this.recognition.onerror = (event) => {
      console.log("Speech Recognition error:", event.error);
    };
  }

  startListening() {
    if (!this.recognition) {
      alert("Voice recognition not supported on your device");
      return;
    }
    this.recognition.start();
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.abort();
    }
  }

  speak(text, callback) {
    if (!("speechSynthesis" in window)) {
      console.log("Text-to-speech not supported");
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = "en-US";

    utterance.onstart = () => {
      this.isSpeaking = true;
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      if (callback) callback();
    };

    window.speechSynthesis.speak(utterance);
  }

  handleVoiceCommand(command) {
    const lowerCommand = command.toLowerCase().trim();

    // Navigation commands
    if (
      lowerCommand.includes("find") ||
      lowerCommand.includes("bin") ||
      lowerCommand.includes("location")
    ) {
      this.speak("Taking you to find bins page");
      setTimeout(() => {
        location.href = "bin-finder.html";
      }, 1000);
    } else if (
      lowerCommand.includes("scan") ||
      lowerCommand.includes("waste") ||
      lowerCommand.includes("detect")
    ) {
      this.speak("Taking you to scan waste page");
      setTimeout(() => {
        location.href = "scan.html";
      }, 1000);
    } else if (
      lowerCommand.includes("profile") ||
      lowerCommand.includes("account")
    ) {
      this.speak("Taking you to your profile");
      setTimeout(() => {
        location.href = "profile.html";
      }, 1000);
    } else if (
      lowerCommand.includes("leaderboard") ||
      lowerCommand.includes("rank") ||
      lowerCommand.includes("competition")
    ) {
      this.speak("Taking you to leaderboard");
      setTimeout(() => {
        location.href = "leaderboard.html";
      }, 1000);
    } else if (
      lowerCommand.includes("home") ||
      lowerCommand.includes("index")
    ) {
      this.speak("Taking you to home page");
      setTimeout(() => {
        location.href = "index.html";
      }, 1000);
    }
    // Help commands
    else if (lowerCommand.includes("help") || lowerCommand.includes("info")) {
      this.speak(
        "You can say: find bins, scan waste, my profile, leaderboard, or home. What would you like to do?",
      );
      setTimeout(() => this.startListening(), 1500);
    }
    // Generic fallback
    else {
      this.speak(
        "Sorry, I didn't understand that. You can say find bins, scan waste, profile, or leaderboard.",
      );
      setTimeout(() => this.startListening(), 2000);
    }
  }

  updateVoiceUI(isListening) {
    const voiceBtn = document.getElementById("voiceAssistantBtn");
    if (!voiceBtn) return;

    if (isListening) {
      voiceBtn.classList.add("listening");
      voiceBtn.innerHTML =
        '<i class="fas fa-microphone"></i> <span class="voice-label">Listening...</span>';
    } else {
      voiceBtn.classList.remove("listening");
      voiceBtn.innerHTML =
        '<i class="fas fa-microphone"></i> <span class="voice-label">Voice Guide</span>';
    }
  }
}

// Create global voice assistant instance
let voiceAssistant = null;

// Initialize voice assistant
function initializeVoiceAssistant() {
  voiceAssistant = new VoiceAssistant();

  // Add voice button to navbar if not exists
  addVoiceButton();

  // Add voice command listener
  setupVoiceCommandListener();

  // Add voice guide to pages
  addVoiceGuides();
}

// Add voice assistant button to navbar
function addVoiceButton() {
  const navActions = document.querySelector(".nav-actions");
  if (!navActions || document.getElementById("voiceAssistantBtn")) return;

  const voiceBtn = document.createElement("button");
  voiceBtn.id = "voiceAssistantBtn";
  voiceBtn.className = "voice-btn";
  voiceBtn.setAttribute("aria-label", "Voice Assistant");
  voiceBtn.innerHTML =
    '<i class="fas fa-microphone"></i> <span class="voice-label">Voice Guide</span>';

  voiceBtn.addEventListener("click", () => {
    if (voiceAssistant.isListening) {
      voiceAssistant.stopListening();
    } else {
      voiceAssistant.speak(
        "Say help to hear available commands, or say find bins, scan waste, profile, or leaderboard",
      );
      setTimeout(() => {
        voiceAssistant.startListening();
      }, 1000);
    }
  });

  navActions.insertBefore(voiceBtn, navActions.firstChild);
}

// Setup voice command keyboard shortcut (hold Space to talk)
function setupVoiceCommandListener() {
  let spacePressed = false;

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !spacePressed && voiceAssistant) {
      spacePressed = true;
      e.preventDefault();
      if (!voiceAssistant.isListening) {
        voiceAssistant.startListening();
      }
    }
  });

  document.addEventListener("keyup", (e) => {
    if (e.code === "Space" && spacePressed) {
      spacePressed = false;
      e.preventDefault();
      if (voiceAssistant.isListening) {
        voiceAssistant.stopListening();
      }
    }
  });
}

// Add voice guides to specific pages
function addVoiceGuides() {
  const pageName = window.location.pathname.split("/").pop() || "index.html";

  if (pageName === "bin-finder.html") {
    addBinFinderVoiceGuide();
  } else if (pageName === "scan.html") {
    addScanVoiceGuide();
  } else if (pageName === "profile.html") {
    addProfileVoiceGuide();
  }
}

function addBinFinderVoiceGuide() {
  // Add voice guidance for bin finder
  const wasteTypeButtons = document.querySelectorAll(".waste-type-btn");

  wasteTypeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-type");
      const text =
        type === "all"
          ? "Showing all waste types"
          : `Selected ${type} recycling bins`;
      voiceAssistant.speak(text);
    });
  });
}

function addScanVoiceGuide() {
  // Add voice guidance for scan page
  const uploadBtn = document.querySelector(".upload-btn");
  const cameraBtn = document.querySelector(".camera-btn");

  if (uploadBtn) {
    uploadBtn.addEventListener("click", () => {
      voiceAssistant.speak("Upload an image of your e-waste item");
    });
  }

  if (cameraBtn) {
    cameraBtn.addEventListener("click", () => {
      voiceAssistant.speak("Open your device camera to capture an image");
    });
  }
}

function addProfileVoiceGuide() {
  // Add voice guidance for profile page
  const tabButtons = document.querySelectorAll(".tab-btn");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = `Opening ${btn.textContent.trim()}`;
      voiceAssistant.speak(text);
    });
  });
}

// Initialize on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeVoiceAssistant);
} else {
  initializeVoiceAssistant();
}

// Provide global access
window.voiceAssistant = voiceAssistant;
window.startVoiceAssistant = () => {
  if (voiceAssistant) {
    voiceAssistant.startListening();
  }
};
