const express = require("express");

const {
    assignPost,
    getAssignedPosts
} = require("../controllers/assignmentController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Assign Post
router.put("/:id", protect, authorizeRoles("Admin", "Manager"), assignPost);

// Get Assigned Posts
router.get("/my-assignments", protect, getAssignedPosts);

module.exports = router;