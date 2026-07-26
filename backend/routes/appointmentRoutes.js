const express = require("express");
const router = express.Router();

const Appointment = require("../models/Appointment");
const { verifyToken } = require("../middleware/authMiddleware");

// =================== ADD APPOINTMENT ===================

router.post("/", verifyToken, async (req, res) => {

    try {

        const appointment = new Appointment({

            patient: req.body.patient,
            doctor: req.body.doctor,
            appointmentDate: req.body.appointmentDate,
            appointmentTime: req.body.appointmentTime,
            symptoms: req.body.symptoms || "",
            status: req.body.status || "Scheduled"

        });

        await appointment.save();

        res.status(201).json({

            success: true,
            message: "Appointment Added Successfully",
            appointment

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});


// =================== GET ALL APPOINTMENTS ===================

router.get("/", verifyToken, async (req, res) => {

    try {

        const appointments = await Appointment.find({ isDeleted: false })
            .populate("patient", "fullName")
            .populate("doctor", "fullName");

        res.status(200).json({

            success: true,
            count: appointments.length,
            appointments

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});

// =================== GET DELETED APPOINTMENTS ===================

router.get("/deleted/list", verifyToken, async (req, res) => {

    try {

        const appointments = await Appointment.find({ isDeleted: true })
            .populate("patient", "fullName")
            .populate("doctor", "fullName");

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});


// =================== GET APPOINTMENT BY ID ===================

router.get("/:id", verifyToken, async (req, res) => {

    try {

        const appointment = await Appointment.findById(req.params.id)
            .populate("patient", "fullName")
            .populate("doctor", "fullName");

        if (!appointment) {

            return res.status(404).json({

                success: false,
                message: "Appointment Not Found"

            });

        }

        res.status(200).json({

            success: true,
            appointment

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});


// =================== UPDATE APPOINTMENT ===================

router.put("/:id", verifyToken, async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(

            req.params.id,
            req.body,
            {
                returnDocument: "after"
            }

        );

        if (!appointment) {

            return res.status(404).json({

                success: false,
                message: "Appointment Not Found"

            });

        }

        res.status(200).json({

            success: true,
            message: "Appointment Updated Successfully",
            appointment

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

});


// =================== DELETE APPOINTMENT ===================

router.delete("/:id", verifyToken, async (req, res) => {

    try {

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { isDeleted: true },
            { new: true }
        );

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Appointment moved to deleted list",
            appointment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

module.exports = router;