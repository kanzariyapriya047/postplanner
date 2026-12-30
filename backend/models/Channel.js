
const mongoose = require("mongoose");

const channelSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    channelName: {
        type: String,
        required: true
    },
    channelType: {
        type: String,
        required: true
    },
    channelURL: {
        type: String,
        required: true
    },
    channelLogo: {
        type: String,
        default: ""
    },
    description: {
        type: String,
        required: true
    },
    createdBy: {
        type: String,
        ref: "User",
        required: true
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }
});

module.exports = mongoose.model("Channel", channelSchema);
