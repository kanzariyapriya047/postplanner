
const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    clientName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    companyName: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }
});

module.exports = mongoose.model("Client", clientSchema);
