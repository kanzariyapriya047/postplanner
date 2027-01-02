
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    postTitle: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        required: true
    },
    mediaId: {
        type: String,
        ref: "Media",
        required: true
    },
    channelId: {
        type: String,
        ref: "Channel",
        required: true
    },
    createdBy: {
        type: String,
        ref: "User",
        required: true
    },
    postCategory: {
        type: String,
        required: true
    },
    postStatus: {
        type: String,
        enum: [
            "Pending Approval",
            "Approved",
            "Published",
            "Scheduled",
            "Rejected"
        ],
        default: "Pending Approval"
    },
    createdDate: {
        type: Date,
        default: Date.now
    },
    publishedAt: {
        type: Date,
        default: null
    }
});

module.exports = mongoose.model("Post", postSchema);
