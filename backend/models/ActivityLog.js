
const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    userId: {
        type: String,
        ref: "User",
        required: true
    },
    activityType: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    activityDate: {
        type: Date,
        required: true
    }
});

module.exports = mongoose.model("ActivityLog", activityLogSchema);
