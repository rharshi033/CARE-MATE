const caregiverPhone =
    document.getElementById("caregiverPhone");

const contactStatus =
    document.getElementById("contactStatus");

const emergencyMessage =
    document.getElementById("emergencyMessage");

// Load saved caregiver number
caregiverPhone.value =
    localStorage.getItem("caremateCaregiverPhone") || "";

// Save caregiver contact
document.getElementById("saveContact")
.addEventListener("click", function() {

    const phone = caregiverPhone.value.trim();

    if (!/^[6-9]\d{9}$/.test(phone)) {
        contactStatus.textContent =
            "Please enter a valid 10 digit mobile number.";
        return;
    }

    localStorage.setItem("caremateCaregiverPhone", phone);

    contactStatus.textContent =
        "Caregiver contact saved successfully.";
});

// Voice announcement
function speakEmergency(message) {

    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    const language =
        localStorage.getItem("caremateLanguage") || "en";

    speech.lang = {
        en: "en-IN",
        kn: "kn-IN",
        hi: "hi-IN"
    }[language];

    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
}

// Emergency button
document.getElementById("sosButton")
.addEventListener("click", function() {

    const phone =
        localStorage.getItem("caremateCaregiverPhone");

    if (!phone) {
        emergencyMessage.textContent =
            "Please save your caregiver number first.";

        speakEmergency(
            "Please save your caregiver contact number first."
        );

        return;
    }

    emergencyMessage.textContent =
        "Opening phone dialler to call your caregiver.";

    speakEmergency(
        "Emergency assistance requested. Calling your caregiver."
    );

    window.location.href = "tel:" + phone;

});