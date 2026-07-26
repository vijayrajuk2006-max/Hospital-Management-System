const express = require("express");
const router = express.Router();

const {
    createPatient,
    getPatients,
    getPatientById,
    deletePatient,
    getDeletedPatients
} = require("../controllers/patientController");

// Create patient
router.post("/", createPatient);

// Get all active patients
router.get("/", getPatients);

// Get deleted patients
router.get("/deleted/list", getDeletedPatients);

// Get single patient
router.get("/:id", getPatientById);

// Delete patient (Soft Delete)
router.delete("/:id", deletePatient);

module.exports = router;