const API = "http://localhost:5000/api";

function getToken(){
    return localStorage.getItem("token");
}


// ================= LOAD PATIENTS =================

async function loadPatients(){

    try{

        const res = await fetch(`${API}/patients`,{

            headers:{
                "Authorization": `Bearer ${getToken()}`
            }

        });


        const data = await res.json();

        console.log("Patients:",data);



        let options = `<option value="">Select Patient</option>`;


        if(data.success){

            data.patients.forEach(patient=>{

                options += `
                    <option value="${patient._id}">
                        ${patient.fullName}
                    </option>
                `;

            });

        }


        document.getElementById("patient").innerHTML = options;


    }
    catch(error){

        console.log("Patient Error:",error);

    }

}





// ================= LOAD DOCTORS =================


async function loadDoctors(){


    try{


        const res = await fetch(`${API}/doctors`,{


            headers:{

                "Authorization": `Bearer ${getToken()}`

            }


        });



        const data = await res.json();


        console.log("Doctors:",data);



        let options = `<option value="">Select Doctor</option>`;



        if(data.success){


            data.doctors.forEach(doctor=>{


                options += `

                <option value="${doctor._id}">
                    ${doctor.fullName}
                </option>

                `;


            });


        }



        document.getElementById("doctor").innerHTML = options;



    }
    catch(error){


        console.log("Doctor Error:",error);


    }


}




// ================= LOAD APPOINTMENTS =================


async function loadAppointments(){


    try{


        const res = await fetch(`${API}/appointments`,{


            headers:{

                "Authorization": `Bearer ${getToken()}`

            }


        });



        const data = await res.json();



        console.log("Appointments:",data);



        let rows = "";



        if(data.success){



            data.appointments.forEach(app=>{


                rows += `

<tr>

    <td>${app.patient?.fullName || "N/A"}</td>

    <td>${app.doctor?.fullName || "N/A"}</td>

    <td>
        ${app.appointmentDate
            ? new Date(app.appointmentDate).toLocaleDateString()
            : "N/A"}
    </td>

    <td>${app.appointmentTime}</td>

    <td>${app.symptoms || "-"}</td>

    <td>

        <select onchange="updateStatus('${app._id}', this.value)">

            <option value="Scheduled"
                ${app.status === "Scheduled" ? "selected" : ""}>
                Scheduled
            </option>

            <option value="Confirmed"
                ${app.status === "Confirmed" ? "selected" : ""}>
                Confirmed
            </option>

            <option value="Completed"
                ${app.status === "Completed" ? "selected" : ""}>
                Completed
            </option>

            <option value="Cancelled"
                ${app.status === "Cancelled" ? "selected" : ""}>
                Cancelled
            </option>

        </select>

    </td>

    <td>

        <button
            class="delete-btn"
            onclick="deleteAppointment('${app._id}')">

            Delete

        </button>

    </td>

</tr>

`;


            });



            document.getElementById("appointmentCount").innerText =
            data.count;


        }
        else{


            rows = `
            <tr>
            <td colspan="5">
            No Appointments Found
            </td>
            </tr>
            `;


            document.getElementById("appointmentCount").innerText = 0;


        }



        document.getElementById("appointmentTable").innerHTML = rows;



    }
    catch(error){


        console.log("Appointment Error:",error);


    }


}





// ================= ADD APPOINTMENT =================


// ================= ADD APPOINTMENT =================

document
.getElementById("appointmentForm")
.addEventListener("submit", async function (e) {

    e.preventDefault();

    const patient =
    document.getElementById("patient").value;

    const doctor =
    document.getElementById("doctor").value;

    const appointmentDate =
    document.getElementById("date").value;

    const appointmentTime =
    document.getElementById("time").value;

    const symptoms =
    document.getElementById("symptoms").value;

    if (!patient || !doctor || !appointmentDate || !appointmentTime) {

        alert("Please fill all required fields");
        return;

    }

    try {

        const res = await fetch(`${API}/appointments`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`

            },

            body: JSON.stringify({

                patient,
                doctor,
                appointmentDate,
                appointmentTime,
                symptoms,
                status: "Scheduled"

            })

        });

        const data = await res.json();

        console.log("Add Appointment:", data);

        if (data.success) {

            alert("Appointment Added Successfully");

            document
            .getElementById("appointmentForm")
            .reset();

            loadAppointments();

        } else {

            alert(data.message || "Failed");

        }

    } catch (error) {

        console.log("Add Appointment Error:", error);

    }

});

async function updateStatus(id, status) {

    try {

        const res = await fetch(`${API}/appointments/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },

            body: JSON.stringify({
                status: status
            })

        });

        const data = await res.json();

        if (data.success) {

            alert("Status Updated Successfully");
            loadAppointments();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

    }

}

async function deleteAppointment(id) {

    if (!confirm("Delete this Appointment?")) return;

    try {

        const res = await fetch(`${API}/appointments/${id}`, {

            method: "DELETE",

            headers: {
                "Authorization": `Bearer ${getToken()}`
            }

        });

        const data = await res.json();

        if (data.success) {

            alert("Appointment Deleted Successfully");
            loadAppointments();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

    }

}

// ================= INITIAL LOAD =================


loadPatients();

loadDoctors();

loadAppointments();