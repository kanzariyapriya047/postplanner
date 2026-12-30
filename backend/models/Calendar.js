
const mongoose = require("mongoose");

const calendarSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    postId: {
        type: String,
        ref: "Post",
        required: true
    },
    channelId: {
        type: String,
        ref: "Channel",
        required: true
    },
    scheduledDate: {
        type: Date,
        required: true
    },
    scheduledTime: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["Scheduled", "Published", "Failed"],
        default: "Scheduled"
    }
});

module.exports = mongoose.model("Calendar", calendarSchema);
