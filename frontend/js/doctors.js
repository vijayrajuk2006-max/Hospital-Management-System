const API="http://localhost:5000/api/doctors";


const token = localStorage.getItem("token");

// ================= DELETE DOCTOR =================

async function deleteDoctor(id){

    if(!confirm("Delete this Doctor?")) return;

    try{

        const res = await fetch(`${API}/${id}`,{

            method:"DELETE",

            headers:{
                "Authorization": `Bearer ${token}`
            }

        });

        const data = await res.json();

        if(data.success){

            alert("Doctor Deleted Successfully");

            loadDoctors();

        }else{

            alert(data.message);

        }

    }
    catch(error){

        console.log("Delete Doctor Error:",error);

    }

}

// LOAD DOCTORS

async function loadDoctors(){


let res = await fetch(API,{

    headers:{
        "Authorization": `Bearer ${token}`
    }

});


let data = await res.json();


let rows="";


data.doctors.forEach(doctor=>{


rows +=`

<tr>

<td>${doctor.fullName}</td>

<td>${doctor.specialization}</td>

<td>${doctor.experience} Years</td>

<td>${doctor.phone}</td>

<td>${doctor.email}</td>

<td>${doctor.department}</td>

<td>

<button
class="delete-btn"
onclick="deleteDoctor('${doctor._id}')">

Delete

</button>

</td>

</tr>

`;


});


document.getElementById("doctorTable").innerHTML=rows;


}




// ================= ADD DOCTOR =================

document.getElementById("doctorForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const specialization = document.getElementById("specialization").value.trim();
    const experience = Number(document.getElementById("experience").value);
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();

    // ================= VALIDATION =================

    if (fullName === "") {
        alert("Doctor Name is required");
        return;
    }

    if (!/^[A-Za-z .]+$/.test(fullName)) {
        alert("Doctor Name should contain only letters");
        return;
    }

    if (specialization === "") {
        alert("Specialization is required");
        return;
    }

    if (isNaN(experience) || experience < 0 || experience > 50) {
        alert("Experience must be between 0 and 50 years");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must be exactly 10 digits");
        return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert("Enter a valid email address");
        return;
    }

    if (department === "") {
        alert("Department is required");
        return;
    }

    // ================= DOCTOR OBJECT =================

    const doctor = {
        fullName,
        specialization,
        experience,
        phone,
        email,
        department
    };

    try {

        const res = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify(doctor)

        });

        const data = await res.json();

        console.log(data);

        if (data.success) {

            alert("Doctor Added Successfully");

            document.getElementById("doctorForm").reset();

            loadDoctors();

        } else {

            alert(data.message || "Failed to add doctor");

        }

    } catch (error) {

        console.log("Add Doctor Error:", error);
        alert("Server Error");

    }

});




loadDoctors();