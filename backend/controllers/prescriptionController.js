const Prescription = require("../models/prescription");
const Appointment = require("../models/appointment");


// ================= CREATE PRESCRIPTION =================

exports.createPrescription = async (req, res) => {

    try {

        console.log("========== PRESCRIPTION REQUEST ==========");
        console.log(req.body);

        console.log("Prescription Data:", req.body);


        // Find appointment

        const appointment = await Appointment.findById(
            req.body.appointment
        );


        if (!appointment) {

            return res.status(404).json({
                success:false,
                message:"Appointment not found"
            });

        }


        console.log("Appointment Found:", appointment);



        // Check patient

        if (
            appointment.patient.toString() !== 
            req.body.patient.toString()
        ) {

            return res.status(400).json({
                success:false,
                message:"Selected patient does not belong to this appointment"
            });

        }



        // Check doctor

        if (
            appointment.doctor.toString() !== 
            req.body.doctor.toString()
        ) {

            return res.status(400).json({
                success:false,
                message:"Selected doctor does not belong to this appointment"
            });

        }



        // Create prescription

        const prescription = await Prescription.create(req.body);



        res.status(201).json({

            success:true,

            message:"Prescription created successfully",

            prescription

        });



    } catch(error) {


        console.log(error);


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// ================= GET ALL PRESCRIPTIONS =================

exports.getPrescriptions = async(req,res)=>{

    try {


        const prescriptions = await Prescription.find()

        .populate("patient")

        .populate("doctor")

        .populate("appointment");



        res.status(200).json({

            success:true,

            prescriptions

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// ================= GET PRESCRIPTION BY ID =================

exports.getPrescriptionById = async(req,res)=>{

    try {


        const prescription = await Prescription.findById(req.params.id)

        .populate("patient")

        .populate("doctor")

        .populate("appointment");



        if(!prescription){

            return res.status(404).json({

                success:false,

                message:"Prescription not found"

            });

        }



        res.status(200).json({

            success:true,

            prescription

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// ================= UPDATE PRESCRIPTION =================

exports.updatePrescription = async(req,res)=>{

    try {


        const prescription = await Prescription.findByIdAndUpdate(

            req.params.id,

            req.body,

            {new:true}

        );


        res.status(200).json({

            success:true,

            message:"Prescription updated successfully",

            prescription

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// ================= DELETE PRESCRIPTION =================

exports.deletePrescription = async(req,res)=>{

    try {


        await Prescription.findByIdAndDelete(req.params.id);


        res.status(200).json({

            success:true,

            message:"Prescription deleted successfully"

        });



    } catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};