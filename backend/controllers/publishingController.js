const {
    getPublishingPostsService,
    publishPostService,
    getPublishedPostsService,
    getScheduledPostsService
} = require("../services/publishingService");

// Get all posts for publishing management and history views.
const getPublishingPosts = async (req, res) => {
    try {
        const posts = await getPublishingPostsService();
        return res.status(200).json({
            message: "Publishing Posts Fetched Successfully",
            data: posts
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// Publish Post
const publishPost = async (req, res) => {
    try {
        const post = await publishPostService(req.params.id);

        res.status(200).json({
            message: "Post Published Successfully",
            data: post
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get Published Posts
const getPublishedPosts = async (req, res) => {
    try {
        const posts = await getPublishedPostsService();

        res.status(200).json({
            message: "Published Posts Fetched Successfully",
            data: posts
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Scheduled Posts
const getScheduledPosts = async (req, res) => {
    try {
        const posts = await getScheduledPostsService();

        res.status(200).json({
            message: "Scheduled Posts Fetched Successfully",
            data: posts
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export Functions
module.exports = {
    getPublishingPosts,
    publishPost,
    getPublishedPosts,
    getScheduledPosts
};
