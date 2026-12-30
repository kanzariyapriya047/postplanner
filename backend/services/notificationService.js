const ActivityLog = require("../models/ActivityLog");

// Create Notification
const createNotificationService = async (
    userId,
    activityType,
    description
) => {
    const notification = await ActivityLog.create({
        userId,
        activityType,
        description,
        activityDate: new Date()
    });

    return notification;
};

// Get User Notifications
const getUserNotificationsService = async (userId) => {
    const notifications = await ActivityLog.find({
        userId: userId
    }).sort({ activityDate: -1 });

    return notifications;
};

// Export Services
module.exports = {
    createNotificationService,
    getUserNotificationsService
};