const {
    registerUserService,
    loginUserService
} = require("../services/authService");

const User = require("../models/User");
const bcrypt = require("bcryptjs");

// User Registration
const registerUser = async (req, res) => {
    try {
        const user = await registerUserService(req.body);

        res.status(201).json({
            message: "Registration Successful",
            data: {
                id: String(user._id),
                userId: String(user._id),
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please Enter Email and Password"
            });
        }

        const { user, token } = await loginUserService(
            email,
            password
        );

        res.status(200).json({
            message: "Login Successful",
            token,
            data: {
                id: String(user._id),
                userId: String(user._id),
                name: user.name,
                email: user.email,
                role: user.role,
                mobileNumber: user.mobileNumber,
                status: user.status,
                profileImage: user.profileImage,
                createdDate: user.createdDate
            }
        });

    } catch (error) {
        const invalidCredentials = error.message === "Invalid Email or Password";
        res.status(invalidCredentials ? 401 : 500).json({
            message: error.message || "Unable to log in."
        });
    }
};

// Get User Profile
const getProfile = async (req, res) => {
    try {
        const user = await User.collection.findOne(
            { _id: req.user._id },
            { projection: { password: 0 } }
        );

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "Profile Fetched Successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Change Password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: "Current and new passwords are required." });
        }
        if (newPassword.length < 6) {
            return res.status(400).json({ message: "New password must be at least 6 characters." });
        }

        const user = await User.collection.findOne({ _id: req.user._id });
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }

        const currentPasswordMatches = await bcrypt.compare(currentPassword, user.password);
        if (!currentPasswordMatches) {
            return res.status(400).json({ message: "Current password is incorrect." });
        }

        if (currentPassword === newPassword) {
            return res.status(400).json({ message: "New password must be different from the current password." });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        const updateResult = await User.collection.updateOne(
            { _id: req.user._id },
            { $set: { password: hashedPassword } }
        );

        if (updateResult.matchedCount !== 1) {
            return res.status(404).json({ message: "User Not Found" });
        }

        return res.status(200).json({ message: "Password changed successfully." });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Unable to change password." });
    }
};
// Export Functions
module.exports = {
    registerUser,
    loginUser,
    getProfile,
    changePassword
};
