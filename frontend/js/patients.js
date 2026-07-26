const API = "http://localhost:5000/api/patients";


// GET TOKEN
function getToken(){
    return localStorage.getItem("token");
}



// ================= LOAD PATIENTS =================

async function loadPatients(){

    try{

        const res = await fetch(API,{

            headers:{
                "Authorization": `Bearer ${getToken()}`
            }

        });


        const data = await res.json();


        console.log("Patients:",data);



        let rows="";


        if(data.success && data.patients.length > 0){


            data.patients.forEach(patient=>{


                rows += `

<tr>

    <td>${patient.fullName}</td>

    <td>${patient.age}</td>

    <td>${patient.gender}</td>

    <td>${patient.phone}</td>

    <td>${patient.disease}</td>

    <td>${patient.address || "N/A"}</td>

    <td>

        <button
            class="delete-btn"
            onclick="deletePatient('${patient._id}')">

            Delete

        </button>

    </td>

</tr>

`;


            });


        }
        else{

            rows = `
            <tr>
                <td colspan="6">
                    No Patients Found
                </td>
            </tr>
            `;

        }



        document.getElementById("patientTable").innerHTML = rows;



    }
    catch(error){

        console.log("Load Patient Error:",error);

    }

}




// ================= ADD PATIENT =================

document.getElementById("patientForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const age = Number(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const phone = document.getElementById("phone").value.trim();
    const disease = document.getElementById("disease").value.trim();
    const address = document.getElementById("address").value.trim();

    // ================= VALIDATION =================

    if (fullName === "") {
        alert("Patient Name is required");
        return;
    }

    // Only letters and spaces
    if (!/^[A-Za-z ]+$/.test(fullName)) {
        alert("Patient Name should contain only letters");
        return;
    }

    if (isNaN(age) || age < 1 || age > 120) {
        alert("Enter a valid age (1-120)");
        return;
    }

    if (gender === "") {
        alert("Please select Gender");
        return;
    }

    // Exactly 10 digits
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must be exactly 10 digits");
        return;
    }

    if (disease === "") {
        alert("Disease is required");
        return;
    }

    if (address === "") {
        alert("Address is required");
        return;
    }

    // ================= PATIENT OBJECT =================

    const patient = {
        fullName,
        age,
        gender,
        phone,
        disease,
        address
    };

    try {

        const res = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${getToken()}`
            },

            body: JSON.stringify(patient)

        });

        const data = await res.json();

        console.log("Add Patient:", data);

        if (data.success) {

            alert("Patient Added Successfully");

            document.getElementById("patientForm").reset();

            loadPatients();

        } else {

            alert(data.message || "Failed to add patient");

        }

    } catch (error) {

        console.log("Add Patient Error:", error);

    }

});


// ================= DELETE PATIENT =================

async function deletePatient(id){

    if(!confirm("Delete this Patient?")) return;

    try{

        const res = await fetch(`${API}/${id}`,{

            method:"DELETE",

            headers:{
                "Authorization": `Bearer ${getToken()}`
            }

        });

        const data = await res.json();

        if(data.success){

            alert("Patient Deleted Successfully");

            loadPatients();

        }else{

            alert(data.message);

        }

    }
    catch(error){

        console.log("Delete Patient Error:",error);

    }

}


// INITIAL LOAD

loadPatients();