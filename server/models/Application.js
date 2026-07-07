const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    company: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["Applied", "Assessment", "Interview", "Offer", "Rejected", "Ghosted"],
        default: "Applied",
    },
    appliedDate: {
        type: Date,
        default: Date.now,
    },
    assessmentDeadline: {
        type: Date,
    },
    jobUrl: {
        type: String,
    },
    notes: {
        type: String,
    },
    lastUpdated: {
        type: Date,
        default: Date.now,
    },
    reminderSent: {
        type: Boolean,
        default: false,
    },
});

module.exports = mongoose.model("Application", applicationSchema);
