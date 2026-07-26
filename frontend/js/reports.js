const API = "http://localhost:5000/api";

function getToken() {
    return localStorage.getItem("token");
}

async function loadReports() {

    try {

        const headers = {
            "Authorization": `Bearer ${getToken()}`
        };

        // Load all APIs together
        const [
            patientsRes,
            doctorsRes,
            appointmentsRes,
            prescriptionsRes,
            billsRes
        ] = await Promise.all([

            fetch(`${API}/patients`, { headers }),
            fetch(`${API}/doctors`, { headers }),
            fetch(`${API}/appointments`, { headers }),
            fetch(`${API}/prescriptions`, { headers }),
            fetch(`${API}/billing`, { headers })

        ]);

        const patients = await patientsRes.json();
        const doctors = await doctorsRes.json();
        const appointments = await appointmentsRes.json();
        const prescriptions = await prescriptionsRes.json();
        const bills = await billsRes.json();

        // Counts
        const patientCount = patients.count || 0;
        const doctorCount = doctors.count || 0;
        const appointmentCount = appointments.count || 0;
        const prescriptionCount = prescriptions.count || 0;
        const billCount = bills.count || 0;

        // Revenue
        let revenue = 0;

        if (bills.success && bills.bills) {

            bills.bills.forEach(bill => {

                revenue += Number(bill.amount || 0);

            });

        }

        // Dashboard Cards
        document.getElementById("patientCount").innerText = patientCount;
        document.getElementById("doctorCount").innerText = doctorCount;
        document.getElementById("appointmentCount").innerText = appointmentCount;
        document.getElementById("prescriptionCount").innerText = prescriptionCount;
        document.getElementById("billCount").innerText = billCount;
        document.getElementById("revenue").innerText = "₹" + revenue;

        // Table
        document.getElementById("pTable").innerText = patientCount;
        document.getElementById("dTable").innerText = doctorCount;
        document.getElementById("aTable").innerText = appointmentCount;
        document.getElementById("prTable").innerText = prescriptionCount;
        document.getElementById("bTable").innerText = billCount;

        // Chart
        const ctx = document.getElementById("reportChart");

        new Chart(ctx, {

            type: "bar",

            data: {

                labels: [
                    "Patients",
                    "Doctors",
                    "Appointments",
                    "Prescriptions",
                    "Bills"
                ],

                datasets: [{

                    label: "Hospital Report",

                    data: [

                        patientCount,
                        doctorCount,
                        appointmentCount,
                        prescriptionCount,
                        billCount

                    ]

                }]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        display: true

                    }

                }

            }

        });

    }
    catch (error) {

        console.log(error);

    }

}


const API = "http://localhost:5000/api";

async function loadDoctors(){

    try {

        const res = await fetch(`${API}/doctors`);

        const data = await res.json();

        console.log("Doctor Data:", data);

        const doctorSelect = document.getElementById("doctorSelect");

        doctorSelect.innerHTML = `
            <option value="">Select Doctor</option>
        `;

        data.doctors.forEach(doctor => {

            doctorSelect.innerHTML += `
                <option value="${doctor._id}">
                    ${doctor.fullName} (${doctor.specialization})
                </option>
            `;

        });

    } catch(error){
        console.log("Doctor Loading Error:", error);
    }
}


loadDoctors();
loadReports();