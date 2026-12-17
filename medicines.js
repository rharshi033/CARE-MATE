let medicines = JSON.parse(
    localStorage.getItem("caremateMedicines") || "[]"
);

const medicineName = document.getElementById("medicineName");
const medicineDose = document.getElementById("medicineDose");
const medicineTime = document.getElementById("medicineTime");
const medicineInstructions =
    document.getElementById("medicineInstructions");

const medicineItems = document.getElementById("medicineItems");
const medicineStatus = document.getElementById("medicineStatus");

function saveMedicines() {
    localStorage.setItem(
        "caremateMedicines",
        JSON.stringify(medicines)
    );
}

function displayMedicines() {

    medicineItems.innerHTML = "";

    if (medicines.length === 0) {
        medicineItems.innerHTML =
            "<p>No medicines added yet.</p>";
        return;
    }

    medicines.forEach(function(medicine, index) {

        const card = document.createElement("div");
        card.className = "medicine-card";

        const name = document.createElement("h3");
        name.textContent = medicine.name;

        const dose = document.createElement("p");
        dose.textContent = "Dosage: " + medicine.dose;

        const time = document.createElement("p");
        time.textContent = "Time: " + medicine.time;

        const instructions = document.createElement("p");
        instructions.textContent =
            "Instructions: " + medicine.instructions;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Medicine";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            medicines.splice(index, 1);
            saveMedicines();
            displayMedicines();
        });

        card.appendChild(name);
        card.appendChild(dose);
        card.appendChild(time);
        card.appendChild(instructions);
        card.appendChild(deleteButton);

        medicineItems.appendChild(card);
    });
}

document.getElementById("addMedicine")
.addEventListener("click", function() {

    const name = medicineName.value.trim();
    const dose = medicineDose.value.trim();
    const time = medicineTime.value;
    const instructions = medicineInstructions.value;

    medicineStatus.textContent = "";

    if (name === "" || dose === "" || time === "") {
        medicineStatus.textContent =
            "Please enter medicine name, dosage and time.";
        return;
    }

    medicines.push({
        name: name,
        dose: dose,
        time: time,
        instructions: instructions
    });

    saveMedicines();
    displayMedicines();

    medicineName.value = "";
    medicineDose.value = "";
    medicineTime.value = "";

    medicineStatus.textContent =
        "Medicine added successfully!";

});

displayMedicines();