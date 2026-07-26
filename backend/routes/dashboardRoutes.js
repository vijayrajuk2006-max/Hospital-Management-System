const express = require("express");
const router = express.Router();

const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Bill = require("../models/Bill");

const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");


// Dashboard Statistics

router.get("/", verifyToken, isAdmin, async(req,res)=>{

    try{

        const patients = await Patient.countDocuments();

        const doctors = await Doctor.countDocuments();

        const appointments = await Appointment.countDocuments();

        const bills = await Bill.countDocuments();


        const revenue = await Bill.aggregate([
            {
                $match:{
                    paymentStatus:"Paid"
                }
            },
            {
                $group:{
                    _id:null,
                    total:{
                        $sum:"$totalAmount"
                    }
                }
            }
        ]);


        res.json({

            success:true,

            dashboard:{
                totalPatients:patients,
                totalDoctors:doctors,
                totalAppointments:appointments,
                totalBills:bills,
                totalRevenue:
                revenue[0]?.total || 0
            }

        });


    }
    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

});


module.exports = router;