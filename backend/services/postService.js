const Post = require("../models/Post");

// Create Post Service
const createPostService = async (postData) => {
    const post = await Post.create(postData);
    return post;
};

// Get All Posts Service
const getAllPostsService = async () => {
    const posts = await Post.find();
    return posts;
};

// Get Post By ID Service
const getPostByIdService = async (postId) => {
    const post = await Post.findById(postId)
        .populate("channelId", "channelName");

    if (!post) {
        throw new Error("Post Not Found");
    }

    return post;
};

// Update Post Service
const updatePostService = async (postId, postData) => {
    const post = await Post.findByIdAndUpdate(
        postId,
        postData,
        { new: true, runValidators: true }
    );

    if (!post) {
        throw new Error("Post Not Found");
    }

    return post;
};

// Delete Post Service
const deletePostService = async (postId) => {
    const post = await Post.findByIdAndDelete(postId);

    if (!post) {
        throw new Error("Post Not Found");
    }

    return post;
};

// Export Services
module.exports = {
    createPostService,
    getAllPostsService,
    getPostByIdService,
    updatePostService,
    deletePostService
};