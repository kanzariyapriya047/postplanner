const express = require("express");

const {
    getDashboardStats
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Get Dashboard Statistics
router.get(
    "/",
    protect,
    authorizeRoles("Admin", "Manager"),
    getDashboardStats
);

module.exports = router;