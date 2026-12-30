const {
    approvePostService,
    rejectPostService,
    requestChangesService
} = require("../services/approvalService");

// Approve Post
const approvePost = async (req, res) => {
    try {
        const post = await approvePostService(
            req.params.id,
            req.user._id
        );

        res.status(200).json({
            message: "Post Approved Successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Reject Post
const rejectPost = async (req, res) => {
    try {
        const { reason } = req.body;

        if (!reason) {
            return res.status(400).json({
                message: "Please Enter Rejection Reason"
            });
        }

        const post = await rejectPostService(
            req.params.id,
            req.user._id,
            reason
        );

        res.status(200).json({
            message: "Post Rejected Successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Request Changes
const requestChanges = async (req, res) => {
    try {
        const { reason } = req.body;

        if (!reason) {
            return res.status(400).json({
                message: "Please Enter Change Request Reason"
            });
        }

        const post = await requestChangesService(
            req.params.id,
            req.user._id,
            reason
        );

        res.status(200).json({
            message: "Changes Requested Successfully",
            data: post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Export Functions
module.exports = {
    approvePost,
    rejectPost,
    requestChanges
};