const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");
const Bill = require("../models/billing");

exports.getPatientReport = async (req, res) => {

    try {

        const patientId = req.params.id;

        const patient = await Patient.findById(patientId);

        const appointment = await Appointment.findOne({
            patient: patientId
        }).populate("doctor");

        const prescription = await Prescription.findOne({
            patient: patientId
        }).populate("doctor");

        const bill = await Bill.findOne({
            patient: patientId
        });

        res.json({

            patient,

            doctor: appointment?.doctor || null,

            appointment: appointment || null,

            prescription: prescription || null,

            billing: bill || {
                amount: 0,
                paymentStatus: "Pending"
            }

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};