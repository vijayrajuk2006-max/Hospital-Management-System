const Bill = require("../models/billing");

// ================= CREATE BILL =================

exports.createBill = async (req, res) => {
    try {

        const bill = await Bill.create(req.body);

        res.status(201).json({
            success: true,
            message: "Bill Created Successfully",
            bill
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= GET ALL BILLS =================

exports.getBills = async (req, res) => {
    try {

        const bills = await Bill.find()
            .populate("patient", "fullName");

        res.status(200).json({
            success: true,
            count: bills.length,
            bills
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= GET BILL BY ID =================

exports.getBillById = async (req, res) => {
    try {

        const bill = await Bill.findById(req.params.id)
            .populate("patient", "fullName");

        if (!bill) {
            return res.status(404).json({
                success: false,
                message: "Bill Not Found"
            });
        }

        res.status(200).json({
            success: true,
            bill
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= UPDATE BILL =================

exports.updateBill = async (req, res) => {
    try {

        const bill = await Bill.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!bill) {
            return res.status(404).json({
                success: false,
                message: "Bill Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Bill Updated Successfully",
            bill
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ================= DELETE BILL =================

exports.deleteBill = async (req, res) => {
    try {

        const bill = await Bill.findByIdAndDelete(req.params.id);

        if (!bill) {
            return res.status(404).json({
                success: false,
                message: "Bill Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Bill Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};