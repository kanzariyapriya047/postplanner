const express = require("express");

const {
    approvePost,
    rejectPost,
    requestChanges
} = require("../controllers/approvalController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// Manager Approval Routes
router.put("/approve/:id", protect, authorizeRoles("Manager", "Admin"), approvePost);

router.put("/reject/:id", protect, authorizeRoles("Manager", "Admin"), rejectPost);

router.put("/request-changes/:id", protect, authorizeRoles("Manager", "Admin"), requestChanges);

module.exports = router;