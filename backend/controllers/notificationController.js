const {
    createNotificationService,
    getUserNotificationsService
} = require("../services/notificationService");

// Create Notification
const createNotification = async (req, res) => {
    try {
        const { userId, activityType, description } = req.body;

        if (!userId || !activityType || !description) {
            return res.status(400).json({
                message: "Please Enter All Required Fields"
            });
        }

        const notification = await createNotificationService(
            userId,
            activityType,
            description
        );

        res.status(201).json({
            message: "Notification Created Successfully",
            data: notification
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Logged-in User Notifications
const getMyNotifications = async (req, res) => {
    try {
        const notifications = await getUserNotificationsService(
            req.user._id
        );

        res.status(200).json({
            message: "Notifications Fetched Successfully",
            data: notifications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createNotification,
    getMyNotifications
};