const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required: [true, "Patient name is required"],
        trim: true,
        minlength: 3,
        maxlength: 50,
        match: [/^[A-Za-z ]+$/, "Name should contain only letters"]
    },

    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [1, "Age must be at least 1"],
        max: [120, "Age cannot exceed 120"]
    },

    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        required: [true, "Gender is required"]
    },

    phone: {
        type: String,
        required: [true, "Phone number is required"],
        match: [/^[0-9]{10}$/, "Phone number must be exactly 10 digits"]
    },

    disease: {
        type: String,
        required: [true, "Disease is required"],
        trim: true
    },

    address: {
        type: String,
        required: [true, "Address is required"],
        trim: true
    },

    isDeleted: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.models.Patient || mongoose.model("Patient", patientSchema);