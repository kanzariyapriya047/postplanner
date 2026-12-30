const Post = require("../models/Post");

// Publish Post Service
const publishPostService = async (postId) => {
    const post = await Post.findById(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    post.status = "Published";
    post.publishedAt = new Date();

    await post.save();

    return post;
};

// Get Published Posts
const getPublishedPostsService = async () => {
    const posts = await Post.find({
        status: "Published"
    });

    return posts;
};

// Get Scheduled Posts
const getScheduledPostsService = async () => {
    const posts = await Post.find({
        status: "Scheduled"
    });

    return posts;
};

// Export Services
module.exports = {
    publishPostService,
    getPublishedPostsService,
    getScheduledPostsService
};