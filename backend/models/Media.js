
const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    fileType: {
        type: String,
        enum: ["Image", "Video"],
        required: true
    },
    fileURL: {
        type: String,
        required: true
    },
    uploadedBy: {
        type: String,
        ref: "User",
        required: true
    },
    uploadedDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Media", mediaSchema);
