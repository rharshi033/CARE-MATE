const careMateTranslations = {
    en: {
        welcome: "Welcome to CareMate",
        dashboard: "Dashboard",
        medicines: "My Medicines",
        addMedicine: "Add Medicine",
        medicineHistory: "Medicine History",
        reminders: "Medicine Reminders",
        caregiver: "Caregiver Dashboard",
        emergency: "Emergency Assistance",
        back: "Back to Dashboard",
        logout: "Logout",
        name: "Name",
        mobile: "Mobile Number",
        dosage: "Dosage",
        time: "Medicine Time",
        taken: "Medicine Taken",
        missed: "Medicine Missed",
        save: "Save Contact",
        sos: "SOS Emergency",
        help: "You can contact your caregiver whenever you need help."
    },

    kn: {
        welcome: "ಕೇರ್‌ಮೇಟ್‌ಗೆ ಸುಸ್ವಾಗತ",
        dashboard: "ಮುಖ್ಯ ಪುಟ",
        medicines: "ನನ್ನ ಔಷಧಿಗಳು",
        addMedicine: "ಔಷಧಿ ಸೇರಿಸಿ",
        medicineHistory: "ಔಷಧಿ ಇತಿಹಾಸ",
        reminders: "ಔಷಧಿ ಜ್ಞಾಪನೆಗಳು",
        caregiver: "ಆರೈಕೆದಾರರ ಪುಟ",
        emergency: "ತುರ್ತು ಸಹಾಯ",
        back: "ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
        logout: "ಲಾಗ್ ಔಟ್",
        name: "ಹೆಸರು",
        mobile: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
        dosage: "ಪ್ರಮಾಣ",
        time: "ಔಷಧಿ ಸಮಯ",
        taken: "ಔಷಧಿ ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ",
        missed: "ಔಷಧಿ ತಪ್ಪಿಹೋಗಿದೆ",
        save: "ಸಂಪರ್ಕ ಉಳಿಸಿ",
        sos: "ತುರ್ತು ಸಹಾಯ",
        help: "ಸಹಾಯ ಬೇಕಾದಾಗ ನಿಮ್ಮ ಆರೈಕೆದಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    },

    hi: {
        welcome: "केयरमेट में आपका स्वागत है",
        dashboard: "मुख्य पृष्ठ",
        medicines: "मेरी दवाइयाँ",
        addMedicine: "दवाई जोड़ें",
        medicineHistory: "दवाई का इतिहास",
        reminders: "दवाई की याद दिलाना",
        caregiver: "देखभालकर्ता डैशबोर्ड",
        emergency: "आपातकालीन सहायता",
        back: "मुख्य पृष्ठ पर वापस जाएँ",
        logout: "लॉग आउट",
        name: "नाम",
        mobile: "मोबाइल नंबर",
        dosage: "खुराक",
        time: "दवाई का समय",
        taken: "दवाई ले ली",
        missed: "दवाई छूट गई",
        save: "संपर्क सेव करें",
        sos: "आपातकालीन सहायता",
        help: "मदद की आवश्यकता होने पर अपने देखभालकर्ता से संपर्क करें।"
    }
};

function applyCareMateLanguage() {

    const language =
        localStorage.getItem("caremateLanguage") || "en";

    const translations = careMateTranslations[language];

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.getAttribute("data-i18n");

        if (translations[key]) {
            element.textContent = translations[key];
        }
    });

    const selector =
        document.getElementById("language") ||
        document.getElementById("languageSelector");

    if (selector) {
        selector.value = language;
    }
}
function changeCareMateLanguage(language) {

    if (!careMateTranslations[language]) return;

    localStorage.setItem("caremateLanguage", language);

    applyCareMateLanguage();

    const messages = {
        en: "Welcome to CareMate",
        kn: "ಕೇರ್‌ಮೇಟ್‌ಗೆ ಸುಸ್ವಾಗತ",
        hi: "केयरमेट में आपका स्वागत है"
    };

    speakCareMate(messages[language], language);
}

function speakCareMate(message, language) {

    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = {
        en: "en-IN",
        kn: "kn-IN",
        hi: "hi-IN"
    }[language];

    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
}

document.addEventListener("DOMContentLoaded", function() {

    const selector =
        document.getElementById("language") ||
        document.getElementById("languageSelector");

    if (selector) {
        selector.addEventListener("change", function() {
            changeCareMateLanguage(this.value);
        });
    }

    applyCareMateLanguage();
});