const express = require("express");

const {
    addFeedback,
    getAllFeedback,
    getFeedbackById,
    updateFeedback,
    deleteFeedback
} = require("../controllers/feedbackController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Feedback Routes
router.post("/add", protect, addFeedback);
router.get("/", protect, getAllFeedback);
router.get("/:id", protect, getFeedbackById);
router.put("/:id", protect, updateFeedback);
router.delete("/:id", protect, deleteFeedback);

module.exports = router;