const API="http://localhost:5000/api";


async function loadBills(){

try{


let res = await fetch(`${API}/bills`, {

headers:{
"Authorization":`Bearer ${localStorage.getItem("token")}`
}

});


let data = await res.json();


console.log("Bills:",data);



document.getElementById("billCount").innerText =
data.count || 0;



let revenue = 0;

let rows = "";



data.bills.forEach(bill=>{


let amount = Number(
    bill.amount || bill.totalAmount || 0
);


revenue += amount;



rows += `

<tr>

<td>
${
bill.patientName ||
bill.patient?.fullName ||
bill.patient ||
"N/A"
}
</td>


<td>
₹${amount}
</td>


<td>
${
bill.paymentStatus ||
bill.status ||
"Pending"
}
</td>


</tr>

`;



});



document.getElementById("revenueCount").innerText =
"₹" + revenue;



document.getElementById("billTable").innerHTML =
rows;



}

catch(error){

console.log("Billing Error:",error);

}


}



async function loadPatients() {

    try {

        const res = await fetch(`${API}/patients`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });

        const data = await res.json();

        console.log("Patients:", data);

        const patient = document.getElementById("patient");

        patient.innerHTML = `<option value="">Select Patient</option>`;

        data.patients.forEach(p => {

            patient.innerHTML += `
                <option value="${p._id}">
                    ${p.fullName}
                </option>
            `;

        });

    } catch (error) {

        console.log("Patient Error:", error);

    }

}


async function saveBill() {

    const bill = {
        patient: document.getElementById("patient").value,
        amount: Number(document.getElementById("amount").value),
        paymentStatus: document.getElementById("paymentStatus").value
    };

    try {

        const res = await fetch(`${API}/bills`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(bill)
        });

        const data = await res.json();

        console.log("Save Bill:", data);

        if (data.success) {
            alert("Bill Saved Successfully");
            document.getElementById("billForm").reset();
            loadBills();
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.log("Save Bill Error:", error);
    }

}

loadPatients();
loadBills();