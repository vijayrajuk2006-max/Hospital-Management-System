const express = require("express");

const router = express.Router();

const {
    getPatientReport
} = require("../controllers/reportController");


router.get("/patient/:id", getPatientReport);


module.exports = router;