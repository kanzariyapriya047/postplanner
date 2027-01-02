const express = require("express");

const {
    registerUser,
    loginUser,
    getProfile,
    changePassword
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Registration API
router.post("/register", registerUser);

// Login API
router.post("/login", loginUser);

// Get Profile API
router.get("/profile", protect, getProfile);

// Change the signed-in user password
router.put("/change-password", protect, changePassword);

module.exports = router;