const ActivityLog = require("../models/ActivityLog");

// Add Activity Log
const addActivityLog = async (req, res) => {
    try {
        const activityLog = new ActivityLog(req.body);
        const savedActivityLog = await activityLog.save();

        res.status(201).json({
            message: "Activity Log Added Successfully",
            data: savedActivityLog
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Activity Logs
const getAllActivityLogs = async (req, res) => {
    try {
        const activityLogs = await ActivityLog.find();

        res.status(200).json({
            message: "Activity Logs Fetched Successfully",
            data: activityLogs
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Activity Log By ID
const getActivityLogById = async (req, res) => {
    try {
        const activityLog = await ActivityLog.findById(req.params.id);

        if (!activityLog) {
            return res.status(404).json({
                message: "Activity Log Not Found"
            });
        }

        res.status(200).json({ data: activityLog });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Activity Log
const deleteActivityLog = async (req, res) => {
    try {
        const activityLog = await ActivityLog.findByIdAndDelete(req.params.id);

        if (!activityLog) {
            return res.status(404).json({
                message: "Activity Log Not Found"
            });
        }

        res.status(200).json({
            message: "Activity Log Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addActivityLog,
    getAllActivityLogs,
    getActivityLogById,
    deleteActivityLog
};