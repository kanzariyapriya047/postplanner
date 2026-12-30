const Comment = require("../models/Comment");

// Add Feedback
const addFeedback = async (req, res) => {
    try {
        const feedback = await Comment.create(req.body);

        res.status(201).json({
            message: "Feedback Added Successfully",
            data: feedback
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get All Feedback
const getAllFeedback = async (req, res) => {
    try {
        const feedback = await Comment.find();

        res.status(200).json({
            message: "Feedback Fetched Successfully",
            data: feedback
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Feedback By ID
const getFeedbackById = async (req, res) => {
    try {
        const feedback = await Comment.findById(req.params.id);

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback Not Found"
            });
        }

        res.status(200).json({
            message: "Feedback Fetched Successfully",
            data: feedback
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Feedback
const updateFeedback = async (req, res) => {
    try {
        const feedback = await Comment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback Not Found"
            });
        }

        res.status(200).json({
            message: "Feedback Updated Successfully",
            data: feedback
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete Feedback
const deleteFeedback = async (req, res) => {
    try {
        const feedback = await Comment.findByIdAndDelete(req.params.id);

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback Not Found"
            });
        }

        res.status(200).json({
            message: "Feedback Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addFeedback,
    getAllFeedback,
    getFeedbackById,
    updateFeedback,
    deleteFeedback
};