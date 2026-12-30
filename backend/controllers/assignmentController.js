const Post = require("../models/Post");

// Assign Post
const assignPost = async (req, res) => {
    try {
        const { assignedTo } = req.body;

        if (!assignedTo) {
            return res.status(400).json({
                message: "Please Enter Assigned User ID"
            });
        }

        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { assignedTo: assignedTo },
            { new: true, runValidators: true }
        );

        if (!post) {
            return res.status(404).json({
                message: "Post Not Found"
            });
        }

        res.status(200).json({
            message: "Post Assigned Successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get Assigned Posts
const getAssignedPosts = async (req, res) => {
    try {
        const posts = await Post.find({
            assignedTo: req.user._id
        });

        res.status(200).json({
            message: "Assigned Posts Fetched Successfully",
            data: posts
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    assignPost,
    getAssignedPosts
};