const {
    createPostService,
    getAllPostsService,
    getPostByIdService,
    updatePostService,
    deletePostService
} = require("../services/postService");

// Add Post
const addPost = async (req, res) => {
    try {
        const post = await createPostService(req.body);

        res.status(201).json({
            message: "Post Added Successfully",
            data: post
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Posts
const getAllPosts = async (req, res) => {
    try {
        const posts = await getAllPostsService();

        res.status(200).json({
            message: "Posts Fetched Successfully",
            data: posts
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Post By ID
const getPostById = async (req, res) => {
    try {
        const post = await getPostByIdService(req.params.id);

        res.status(200).json({
            data: post
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Update Post
const updatePost = async (req, res) => {
    try {
        const post = await updatePostService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Post Updated Successfully",
            data: post
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Delete Post
const deletePost = async (req, res) => {
    try {
        await deletePostService(req.params.id);

        res.status(200).json({
            message: "Post Deleted Successfully"
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addPost,
    getAllPosts,
    getPostById,
    updatePost,
    deletePost
};