const Patient = require("../models/patient");

// Create Patient
const createPatient = async (req, res) => {
    try {
        const patient = await Patient.create(req.body);

        res.status(201).json({
            success: true,
            message: "Patient Added Successfully",
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Active Patients
const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find({ isDeleted: false });

        res.status(200).json({
            success: true,
            count: patients.length,
            patients
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Patient By ID
const getPatientById = async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Patient
const updatePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient Updated Successfully",
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Soft Delete Patient
const deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            { isDeleted: true },
            { new: true }
        );

        if (!patient) {
            return res.status(404).json({
                success: false,
                message: "Patient Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Patient moved to deleted list",
            patient
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Deleted Patients
const getDeletedPatients = async (req, res) => {
    try {
        const patients = await Patient.find({ isDeleted: true });

        res.status(200).json({
            success: true,
            count: patients.length,
            patients
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createPatient,
    getPatients,
    getPatientById,
    updatePatient,
    deletePatient,
    getDeletedPatients
};