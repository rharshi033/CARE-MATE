function loadCaregiverDashboard() {

    const seniorName =
        localStorage.getItem("caremateName") || "Not registered";

    const seniorPhone =
        localStorage.getItem("carematePhone") || "";

    const medicines = JSON.parse(
        localStorage.getItem("caremateMedicines") || "[]"
    );

    const history = JSON.parse(
        localStorage.getItem("caremateHistory") || "[]"
    );

    // Senior citizen details

    document.getElementById("seniorName").textContent =
        seniorName;

    document.getElementById("seniorPhone").textContent =
        seniorPhone || "Not available";

    // Emergency call

    const callButton =
        document.getElementById("callSenior");

    if (/^[6-9]\d{9}$/.test(seniorPhone)) {
        callButton.href = "tel:" + seniorPhone;
    } else {
        callButton.removeAttribute("href");
        callButton.textContent =
            "Mobile number not available";
    }

    // Medicine summary

    const taken = history.filter(
        item => item.status === "Taken"
    );

    const missed = history.filter(
        item => item.status === "Missed"
    );

    document.getElementById("totalMedicines").textContent =
        medicines.length;

    document.getElementById("takenCount").textContent =
        taken.length;

    document.getElementById("missedCount").textContent =
        missed.length;

    // Medicine history

    const historyContainer =
        document.getElementById("caregiverHistory");

    historyContainer.innerHTML = "";

    if (history.length === 0) {
        historyContainer.textContent =
            "No medicine records available yet.";
        return;
    }

    const sortedHistory = [...history].sort(
        (a, b) =>
            new Date(b.recordedAt) - new Date(a.recordedAt)
    );

    sortedHistory.forEach(function(item) {

        const card = document.createElement("div");
        card.className = "medicine-card";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const dose = document.createElement("p");
        dose.textContent = "Dosage: " + item.dose;

        const date = document.createElement("p");
        date.textContent = "Date: " + item.date;

        const time = document.createElement("p");
        time.textContent = "Scheduled time: " + item.time;

        const status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        status.style.fontWeight = "bold";

        status.style.color =
            item.status === "Taken" ? "green" : "red";

        card.append(name, dose, date, time, status);

        historyContainer.appendChild(card);
    });
}

document.getElementById("refreshRecords")
.addEventListener("click", function() {

    loadCaregiverDashboard();

});

loadCaregiverDashboard();