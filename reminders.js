let medicines = JSON.parse(
    localStorage.getItem("caremateMedicines") || "[]"
);

let history = JSON.parse(
    localStorage.getItem("caremateHistory") || "[]"
);

let reminderTimers = {};
let takenMedicines = new Set();
let started = false;

const reminderList = document.getElementById("reminderList");
const reminderMessage = document.getElementById("reminderMessage");

function speak(message) {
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

function saveHistory() {
    localStorage.setItem(
        "caremateHistory",
        JSON.stringify(history)
    );
}

function recordHistory(index, status) {
    const medicine = medicines[index];
    const today = new Date().toLocaleDateString("en-CA");

    const existing = history.find(item =>
        item.name === medicine.name &&
        item.date === today &&
        item.time === medicine.time
    );

    if (existing) {
        existing.status = status;
        existing.recordedAt = new Date().toISOString();
    } else {
        history.push({
            name: medicine.name,
            dose: medicine.dose,
            time: medicine.time,
            date: today,
            status: status,
            recordedAt: new Date().toISOString()
        });
    }

    saveHistory();
}

function displayReminders() {
    reminderList.innerHTML = "";

    if (medicines.length === 0) {
        reminderList.textContent =
            "No medicines added. Please add medicines first.";
        return;
    }

    medicines.forEach(function(medicine, index) {
        const card = document.createElement("div");
        card.className = "medicine-card";

        const title = document.createElement("h3");
        title.textContent = medicine.name;

        const dose = document.createElement("p");
        dose.textContent = "Dosage: " + medicine.dose;

        const time = document.createElement("p");
        time.textContent = "Time: " + medicine.time;

        const status = document.createElement("p");
        status.id = "status-" + index;
        status.textContent = "Status: Waiting";

        const button = document.createElement("button");
        button.className = "primary-button";
        button.textContent = "Medicine Taken";

        button.addEventListener("click", function() {
            markTaken(index);
        });

        card.append(title, dose, time, status, button);
        reminderList.appendChild(card);
    });
}

function markTaken(index) {
    takenMedicines.add(index);

    clearTimeout(reminderTimers[index]);

    recordHistory(index, "Taken");

    const status = document.getElementById("status-" + index);

    if (status) {
        status.textContent = "Status: Medicine Taken";
    }

    reminderMessage.textContent =
        "Medicine marked as taken successfully.";

    speak("Thank you. Your medicine has been marked as taken.");
}

function checkMedicineTimes() {
    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0");

    medicines.forEach(function(medicine, index) {
        if (
            medicine.time === currentTime &&
            !takenMedicines.has(index) &&
            !reminderTimers[index]
        ) {
            giveReminder(index);
        }
    });
}

function giveReminder(index) {
    const medicine = medicines[index];

    reminderMessage.textContent =
        "Time to take " + medicine.name;

    speak(
        "It is time to take your medicine " +
        medicine.name + ". Dosage " + medicine.dose
    );

    reminderTimers[index] = setTimeout(function() {
        if (!takenMedicines.has(index)) {

            recordHistory(index, "Missed");

            const status =
                document.getElementById("status-" + index);

            if (status) {
                status.textContent = "Status: Missed";
            }

            reminderMessage.textContent =
                medicine.name + " has been marked as missed.";

            speak(
                "You have not confirmed your medicine " +
                medicine.name + ". Please inform your caregiver."
            );
        }
    }, 10 * 60 * 1000);
}

document.getElementById("startReminder")
.addEventListener("click", function() {
    if (started) return;

    if (medicines.length === 0) {
        reminderMessage.textContent =
            "Please add medicines first.";
        return;
    }

    started = true;

    speak("CareMate medicine reminders have started.");

    reminderMessage.textContent =
        "Medicine reminders are active.";

    checkMedicineTimes();

    setInterval(checkMedicineTimes, 10000);
});

displayReminders();