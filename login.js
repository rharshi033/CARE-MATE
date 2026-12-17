const loginTranslations = {
    en: {
        title: "Welcome Back!",
        description: "Please enter your details to continue.",
        name: "Your Name",
        namePlaceholder: "Enter your full name",
        phone: "Mobile Number",
        phonePlaceholder: "Enter 10 digit mobile number",
        continue: "Continue",
        back: "Back",
        emptyName: "Please enter your name.",
        invalidPhone: "Please enter a valid 10 digit mobile number.",
        footer: "Your health, our care."
    },

    kn: {
        title: "ಮತ್ತೆ ಸ್ವಾಗತ!",
        description: "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ.",
        name: "ನಿಮ್ಮ ಹೆಸರು",
        namePlaceholder: "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
        phone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
        continue: "ಮುಂದುವರಿಯಿರಿ",
        back: "ಹಿಂದೆ",
        emptyName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
        invalidPhone: "ಸರಿಯಾದ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",
        footer: "ನಿಮ್ಮ ಆರೋಗ್ಯ, ನಮ್ಮ ಕಾಳಜಿ."
    },

    hi: {
        title: "फिर से स्वागत है!",
        description: "आगे बढ़ने के लिए अपना विवरण दर्ज करें।",
        name: "आपका नाम",
        namePlaceholder: "अपना पूरा नाम दर्ज करें",
        phone: "मोबाइल नंबर",
        phonePlaceholder: "10 अंकों का मोबाइल नंबर दर्ज करें",
        continue: "आगे बढ़ें",
        back: "वापस",
        emptyName: "कृपया अपना नाम दर्ज करें।",
        invalidPhone: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
        footer: "आपका स्वास्थ्य, हमारी देखभाल।"
    }
};

let currentLanguage =
    localStorage.getItem("caremateLanguage") || "en";

function updateLoginPage() {
    const t = loginTranslations[currentLanguage];

    document.getElementById("loginTitle").textContent = t.title;
    document.getElementById("loginDescription").textContent = t.description;
    document.getElementById("nameLabel").textContent = t.name;
    document.getElementById("userName").placeholder = t.namePlaceholder;
    document.getElementById("phoneLabel").textContent = t.phone;
    document.getElementById("userPhone").placeholder = t.phonePlaceholder;
    document.getElementById("continueButton").textContent = t.continue;
    document.getElementById("backButton").textContent = t.back;
    document.getElementById("loginFooter").textContent = t.footer;
}

updateLoginPage();

// Continue login
document.getElementById("continueButton")
.addEventListener("click", function() {

    const name = document.getElementById("userName").value.trim();
    const phone = document.getElementById("userPhone").value.trim();

    const status = document.getElementById("loginStatus");
    const t = loginTranslations[currentLanguage];

    status.textContent = "";

    if (name === "") {
        status.textContent = t.emptyName;
        return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
        status.textContent = t.invalidPhone;
        return;
    }

    localStorage.setItem("caremateName", name);
    localStorage.setItem("carematePhone", phone);

    window.location.href = "dashboard.html";
});

// Back to welcome page
document.getElementById("backButton")
.addEventListener("click", function() {
    window.location.href = "index.html";
});