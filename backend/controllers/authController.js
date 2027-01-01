const {
    registerUserService,
    loginUserService
} = require("../services/authService");

const User = require("../models/User");

// User Registration
const registerUser = async (req, res) => {
    try {
        const user = await registerUserService(req.body);

        res.status(201).json({
            message: "Registration Successful",
            data: {
                id: user._id,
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
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(401).json({
            message: error.message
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

// Export Functions
module.exports = {
    registerUser,
    loginUser,
    getProfile
};