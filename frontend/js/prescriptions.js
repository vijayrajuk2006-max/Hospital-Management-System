const API = "http://localhost:5000/api";

function getToken() {
    return localStorage.getItem("token");
}

let medicines = [];

// ================= LOAD PATIENTS =================

async function loadPatients() {

    const res = await fetch(`${API}/patients`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    const data = await res.json();

    const patient = document.getElementById("patient");

    patient.innerHTML = `<option value="">Select Patient</option>`;

    data.patients.forEach(p => {

        patient.innerHTML += `
            <option value="${p._id}">
                ${p.fullName}
            </option>
        `;

    });

}

// ================= LOAD DOCTORS =================

async function loadDoctors() {

    const res = await fetch(`${API}/doctors`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    const data = await res.json();

    const doctor = document.getElementById("doctor");

    doctor.innerHTML = `<option value="">Select Doctor</option>`;

    data.doctors.forEach(d => {

        doctor.innerHTML += `
            <option value="${d._id}">
                ${d.fullName}
            </option>
        `;

    });

}

// ================= LOAD APPOINTMENTS =================

async function loadAppointments() {

    const res = await fetch(`${API}/appointments`, {
        headers: {
            Authorization: `Bearer ${getToken()}`
        }
    });

    const data = await res.json();

    const appointment = document.getElementById("appointment");

    appointment.innerHTML = `
        <option value="">Select Appointment</option>
    `;

    data.appointments.forEach(a => {

        appointment.innerHTML += `
            <option value="${a._id}">
                ${new Date(a.appointmentDate).toLocaleDateString()}
                - ${a.appointmentTime}
            </option>
        `;

    });

}


// ================= SHOW MEDICINE INPUT =================

function showMedicineRow() {

    const tbody = document.getElementById("medicineTableBody");

    const emptyRow = document.getElementById("emptyMedicineRow");

    if (emptyRow) {
        emptyRow.remove();
    }

    tbody.innerHTML += `
        <tr>

            <td>
                <input type="text"
                       class="medicine-name"
                       placeholder="Medicine Name">
            </td>

            <td>
                <input type="text"
                       class="medicine-dosage"
                       placeholder="Dosage">
            </td>

            <td>
                <input type="text"
                       class="medicine-duration"
                       placeholder="Duration">
            </td>

            <td>

                <button
                    type="button"
                    class="delete-btn"
                    onclick="removeMedicine(this)">
                    Remove
                </button>

            </td>

        </tr>
    `;

}


// ================= REMOVE MEDICINE =================

function removeMedicine(button) {

    button.parentElement.parentElement.remove();

    const tbody = document.getElementById("medicineTableBody");

    if (tbody.children.length === 0) {

        tbody.innerHTML = `
            <tr id="emptyMedicineRow">
                <td colspan="4">
                    No medicines added.
                </td>
            </tr>
        `;

    }

}

// ================= SAVE PRESCRIPTION =================

async function savePrescription() {

    const patient = document.getElementById("patient").value;
    const doctor = document.getElementById("doctor").value;
    const appointment = document.getElementById("appointment").value;
    const diagnosis = document.getElementById("diagnosis").value;
    const notes = document.getElementById("notes").value;

    const medicines = [];

    document.querySelectorAll("#medicineTableBody tr").forEach(row => {

        if (row.id === "emptyMedicineRow") return;

        const name = row.querySelector(".medicine-name").value.trim();
        const dosage = row.querySelector(".medicine-dosage").value.trim();
        const duration = row.querySelector(".medicine-duration").value.trim();

        if (name && dosage && duration) {

            medicines.push({
                name,
                dosage,
                duration
            });

        }

    });

    if (!patient || !doctor || !appointment || !diagnosis) {

        alert("Please fill all required fields.");
        return;

    }

    if (medicines.length === 0) {

        alert("Please add at least one medicine.");
        return;

    }

    try {

        const res = await fetch(`${API}/prescriptions`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },

            body: JSON.stringify({
                patient,
                doctor,
                appointment,
                diagnosis,
                medicines,
                notes
            })

        });

        const data = await res.json();

        if (data.success) {

            alert("Prescription Added Successfully");

            document.getElementById("prescriptionForm").reset();

            document.getElementById("medicineTableBody").innerHTML = `
                <tr id="emptyMedicineRow">
                    <td colspan="4">No medicines added.</td>
                </tr>
            `;

        } else {

            alert(data.message);

        }

    } catch (err) {

        console.log(err);
        alert("Server Error");

    }

}


// ================= PAGE LOAD =================

window.onload = function () {

    loadPatients();
    loadDoctors();
    loadAppointments();

};