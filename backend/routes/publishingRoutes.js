const express = require("express");

const {
    getPublishingPosts,
    publishPost,
    getPublishedPosts,
    getScheduledPosts
} = require("../controllers/publishingController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Publish Post
router.get("/", protect, authorizeRoles("Admin", "Manager"), getPublishingPosts);
router.put("/:id", protect, authorizeRoles("Admin", "Manager"), publishPost);

// Get Published Posts
router.get("/published", protect, getPublishedPosts);

// Get Scheduled Posts
router.get("/scheduled", protect, getScheduledPosts);

module.exports = router;
