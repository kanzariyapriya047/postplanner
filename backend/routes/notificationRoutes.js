const express = require("express");

const {
    createNotification,
    getMyNotifications
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Create Notification
router.post(
    "/add",
    protect,
    authorizeRoles("Admin", "Manager"),
    createNotification
);

// Get Logged-in User Notifications
router.get(
    "/my-notifications",
    protect,
    getMyNotifications
);

module.exports = router;