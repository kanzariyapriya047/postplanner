const Comment = require("../models/Comment");

// Add Comment
const addComment = async (req, res) => {
    try {
        const comment = new Comment(req.body);
        const savedComment = await comment.save();

        res.status(201).json({
            message: "Comment Added Successfully",
            data: savedComment
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Comments
const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find();

        res.status(200).json({
            message: "Comments Fetched Successfully",
            data: comments
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Comment By ID
const getCommentById = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment Not Found"
            });
        }

        res.status(200).json({ data: comment });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Comment
const updateComment = async (req, res) => {
    try {
        const comment = await Comment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!comment) {
            return res.status(404).json({
                message: "Comment Not Found"
            });
        }

        res.status(200).json({
            message: "Comment Updated Successfully",
            data: comment
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Comment
const deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findByIdAndDelete(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment Not Found"
            });
        }

        res.status(200).json({
            message: "Comment Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addComment,
    getAllComments,
    getCommentById,
    updateComment,
    deleteComment
};