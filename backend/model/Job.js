const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    company: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    location: {
        type: String,
        required: true
    },

    salary: {
        type: String,
        required: true
    },

    type: {
        type: String,
        required: true
    },

    experience: {
        type: String,
        required: true
    },

    vacancies: {
        type: Number,
        required: true,
        min: 1
    },

    description: {
        type: String,
        required: true
    },

    requirements: {
        type: [String],
        required: true
    }

}, {
    timestamps: true
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;