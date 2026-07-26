function login(){


    const email = 
    document.getElementById("email").value;


    const password = 
    document.getElementById("password").value;



    fetch("http://localhost:5000/api/auth/login",
    {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },


        body:JSON.stringify({

            email: email,

            password: password

        })


    })


    .then(response => response.json())


    .then(data => {


        console.log(data);



        if(data.success){


            // Save JWT Token

            localStorage.setItem(
                "token",
                data.token
            );


            // Save User Role

            localStorage.setItem(
                "role",
                data.user.role
            );


            alert("Login Successful");


            // Save User

localStorage.setItem(
    "user",
    JSON.stringify(data.user)
);

// Redirect Based On Role

if (data.user.role === "Admin") {

    window.location.href = "admin-dashboard.html";

}
else if (data.user.role === "Doctor") {

    window.location.href = "doctor-dashboard.html";

}
else if (data.user.role === "Receptionist") {

    window.location.href = "reception-dashboard.html";

}
else {

    alert("Invalid User Role");

}

        }

        else{


            document.getElementById("message")
            .innerHTML = data.message;


        }


    })


    .catch(error => {


        console.log(error);


        document.getElementById("message")
        .innerHTML = "Server Connection Error";


    });


}