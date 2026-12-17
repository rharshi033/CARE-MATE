const history = JSON.parse(
    localStorage.getItem("caremateHistory") || "[]"
);

const historyList = document.getElementById("historyList");

const taken = history.filter(
    item => item.status === "Taken"
);

const missed = history.filter(
    item => item.status === "Missed"
);

document.getElementById("takenCount").textContent =
    taken.length;

document.getElementById("missedCount").textContent =
    missed.length;

function displayHistory() {

    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.textContent =
            "No medicine history available yet.";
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

        historyList.appendChild(card);
    });
}

displayHistory();