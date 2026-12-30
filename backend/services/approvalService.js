const Post = require("../models/Post");

// Approve Post Service
const approvePostService = async (postId, managerId) => {
    const post = await Post.findById(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    post.status = "Approved";
    post.approvedBy = managerId;
    post.approvedAt = new Date();

    await post.save();

    return post;
};

// Reject Post Service
const rejectPostService = async (postId, managerId, reason) => {
    const post = await Post.findById(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    post.status = "Rejected";
    post.approvedBy = managerId;
    post.rejectionReason = reason;

    await post.save();

    return post;
};

// Request Changes Service
const requestChangesService = async (postId, managerId, reason) => {
    const post = await Post.findById(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    post.status = "Changes Requested";
    post.approvedBy = managerId;
    post.rejectionReason = reason;

    await post.save();

    return post;
};

// Export Services
module.exports = {
    approvePostService,
    rejectPostService,
    requestChangesService
};