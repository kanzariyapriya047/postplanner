
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    _id: {
        type: String,
        required: true
    },
    postId: {
        type: String,
        ref: "Post",
        required: true
    },
    userId: {
        type: String,
        ref: "User",
        required: true
    },
    commentText: {
        type: String,
        required: true
    },
    createdDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Comment", commentSchema);
