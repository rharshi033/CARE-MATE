const translations = {
    en: {
        welcome: "Welcome to CareMate",
        description: "Your health, our care. We are here to help you manage your medicines safely.",
        language: "Select Your Language",
        start: "Get Started",
        footer: "Your health, our care.",
        voice: "Welcome to CareMate. Your health, our care."
    },

    kn: {
        welcome: "ಕೇರ್‌ಮೇಟ್‌ಗೆ ಸುಸ್ವಾಗತ",
        description: "ನಿಮ್ಮ ಆರೋಗ್ಯ ನಮ್ಮ ಕಾಳಜಿ. ನಿಮ್ಮ ಔಷಧಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ನಿರ್ವಹಿಸಲು ನಾವು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
        language: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        start: "ಮುಂದುವರಿಯಿರಿ",
        footer: "ನಿಮ್ಮ ಆರೋಗ್ಯ, ನಮ್ಮ ಕಾಳಜಿ.",
        voice: "ಕೇರ್‌ಮೇಟ್‌ಗೆ ಸುಸ್ವಾಗತ. ನಿಮ್ಮ ಆರೋಗ್ಯ ನಮ್ಮ ಕಾಳಜಿ."
    },

    hi: {
        welcome: "केयरमेट में आपका स्वागत है",
        description: "आपका स्वास्थ्य, हमारी देखभाल। हम आपकी दवाइयों को सुरक्षित रूप से संभालने में मदद करते हैं।",
        language: "अपनी भाषा चुनें",
        start: "आगे बढ़ें",
        footer: "आपका स्वास्थ्य, हमारी देखभाल।",
        voice: "केयरमेट में आपका स्वागत है। आपका स्वास्थ्य, हमारी देखभाल।"
    }
};

const languageSelect = document.getElementById("language");

let currentLanguage = localStorage.getItem("caremateLanguage") || "en";

languageSelect.value = currentLanguage;

function speakWelcome() {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(
        translations[currentLanguage].voice
    );

    const voiceLanguages = {
        en: "en-IN",
        kn: "kn-IN",
        hi: "hi-IN"
    };

    message.lang = voiceLanguages[currentLanguage];
    message.rate = 0.85;
    message.pitch = 1;

    window.speechSynthesis.speak(message);
}

function updateWelcomePage() {
    const text = translations[currentLanguage];

    document.getElementById("welcomeTitle").textContent = text.welcome;
    document.getElementById("welcomeDescription").textContent = text.description;
    document.getElementById("languageLabel").textContent = text.language;
    document.getElementById("getStarted").textContent = text.start;
    document.getElementById("footerText").textContent = text.footer;
}

updateWelcomePage();

// Change language
languageSelect.addEventListener("change", function() {
    currentLanguage = this.value;

    localStorage.setItem("caremateLanguage", currentLanguage);

    updateWelcomePage();
    speakWelcome();
});

// Welcome voice when entering the page
window.addEventListener("load", function() {
    setTimeout(speakWelcome, 700);
});

// Open login page
document.getElementById("getStarted")
.addEventListener("click", function() {
    window.location.href = "login.html";
});