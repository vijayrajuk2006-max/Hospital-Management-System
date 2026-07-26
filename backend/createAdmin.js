const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
.then(async()=>{

    const password = await bcrypt.hash(
        "123456",
        10
    );

    const admin = new User({

    fullName:"Admin",
    email:"admin@gmail.com",
    password:password,

    role:"Admin"

});

    await admin.save();

    console.log("Admin Created Successfully");

    process.exit();

})
.catch(err=>{
    console.log(err);
});