const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");

const {
    createPrescription,
    getPrescriptions,
    getPrescriptionById,
    updatePrescription,
    deletePrescription
} = require("../controllers/prescriptionController");


// Create Prescription
router.post("/", verifyToken, createPrescription);

// Get All Prescriptions
router.get("/", verifyToken, getPrescriptions);

// Get Prescription By ID
router.get("/:id", verifyToken, getPrescriptionById);

// Update Prescription
router.put("/:id", verifyToken, updatePrescription);

// Delete Prescription
router.delete("/:id", verifyToken, deletePrescription);

module.exports = router;