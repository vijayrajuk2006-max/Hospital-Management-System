const API = "http://localhost:5000/api";

const token = localStorage.getItem("token");

console.log("Token:", token);

// ==================== PATIENTS ====================

async function loadPatients() {
    try {

        const res = await fetch(`${API}/patients`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await res.json();

        console.log("Patients:", data);

        document.getElementById("patientCount").innerText =
            data.success ? data.count : 0;

    } catch (err) {

        console.log("Patient Error:", err);

    }
}


// ==================== DOCTORS ====================

async function loadDoctors() {

    try {

        const res = await fetch(`${API}/doctors`, {

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await res.json();

        console.log("Doctors:", data);

        document.getElementById("doctorCount").innerText =
            data.success ? data.count : 0;

    }

    catch (err) {

        console.log("Doctor Error:", err);

    }

}


// ==================== APPOINTMENTS ====================

async function loadAppointments() {

    try {

        const res = await fetch(`${API}/appointments`, {

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await res.json();

        console.log("Appointments:", data);

        document.getElementById("appointmentCount").innerText =
            data.success ? data.count : 0;

    }

    catch (err) {

        console.log("Appointment Error:", err);

    }

}


// ==================== BILLS ====================

async function loadBills() {

    try {

        const res = await fetch(`${API}/bills`, {

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await res.json();

        console.log("Bills:", data);

        if (data.success) {

            document.getElementById("billCount").innerText = data.count;

            let revenue = 0;

            data.bills.forEach(bill => {

                revenue += Number(
                    bill.amount ||
                    bill.totalAmount ||
                    0
                );

            });

            document.getElementById("revenueCount").innerText =
                "₹" + revenue;

        }

        else {

            document.getElementById("billCount").innerText = 0;
            document.getElementById("revenueCount").innerText = "₹0";

        }

    }

    catch (err) {

        console.log("Billing Error:", err);

    }

}


// ==================== PRESCRIPTIONS ====================

async function loadPrescriptions() {

    try {

        const res = await fetch(`${API}/prescriptions`, {

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await res.json();

        console.log(JSON.stringify(data, null, 2));

        document.getElementById("prescriptionCount").innerText =
    data.success ? data.prescriptions.length : 0;

    }

    catch (err) {

        console.log("Prescription Error:", err);

    }

}


// ==================== LOAD ====================

loadPatients();
loadDoctors();
loadAppointments();
loadBills();
loadPrescriptions();