let patients = JSON.parse(localStorage.getItem("patients")) || [];

// Get form
const form = document.getElementById("patientForm");

// Get table body
const patientBody = document.getElementById("patientBody");

const totalCount = document.getElementById("totalCount");

const pendingCount = document.getElementById("pendingCount");

const completedCount = document.getElementById("completedCount");

function renderPatients() {
    patientBody.innerHTML = "";

    patients.forEach((patient, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${patient.name}</td>
            <td>${patient.phone}</td>
            <td>${patient.date}</td>
            <td>${patient.status}</td>
            <td>
                <button onclick="markCompleted(${index})">Complete</button>
            </td>
        `;

        patientBody.appendChild(row);
    });

    updateDashboard();
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    const newPatient = {
        name,
        phone,
        date,
        status
    };

    patients.push(newPatient);

    localStorage.setItem("patients", JSON.stringify(patients));

    renderPatients();

    form.reset();
});

function markCompleted(index) {
    patients[index].status = "Completed";

    localStorage.setItem("patients", JSON.stringify(patients));

    renderPatients();
}

function updateDashboard() {
    const rows = patientBody.querySelectorAll("tr");

    let total = rows.length;
    let pending = 0;
    let completed = 0;

    rows.forEach(row => {
        const status = row.cells[3].textContent;
        if (status === "Pending") {
            pending++;
        } else if (status === "Completed") {
            completed++;
        }
    });

    totalCount.textContent = total;
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
}
renderPatients();