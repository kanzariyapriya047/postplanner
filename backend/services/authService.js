const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register User Service
const registerUserService = async (userData) => {
    const {
        name,
        email,
        password,
        mobileNumber,
        role
    } = userData;

    // Check Existing Email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email Already Registered");
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        mobileNumber,
        role
    });

    return user;
};

// Login User Service
const loginUserService = async (email, password) => {
    // Find User
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    console.log("User Found:", user);
    console.log("User ID:", user ? user._id : "No User");


    if (!user) {
        throw new Error("Invalid Email or Password");
    }

    // Check Password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error("Invalid Email or Password");
    }

    // Generate JWT Token
    const token = jwt.sign(
        {
            id: String(user._id),
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return { user, token };
};

// Export Services
module.exports = {
    registerUserService,
    loginUserService
};