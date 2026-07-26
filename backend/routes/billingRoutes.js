const express = require("express");
const router = express.Router();

const {
    createBill,
    getBills,
    getBillById,
    updateBill,
    deleteBill
} = require("../controllers/billingController");

// GET ALL BILLS
router.get("/", getBills);

// GET BILL BY ID
router.get("/:id", getBillById);

// CREATE BILL
router.post("/", createBill);

// UPDATE BILL
router.put("/:id", updateBill);

// DELETE BILL
router.delete("/:id", deleteBill);

module.exports = router;