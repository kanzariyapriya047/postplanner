const mongoose = require("mongoose");
const User = require("../models/User");

// Add User
const addUser = async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();

        res.status(201).json({
            message: "User Added Successfully",
            data: savedUser
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get All Users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password").lean();

        console.log("Fetched User IDs:", users.map(user => ({
            name: user.name,
            id: user._id
        })));

        res.status(200).json({
            message: "Users Fetched Successfully",
            data: users
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get User By ID
// Get User By ID
const getUserById = async (req, res) => {
    try {
        const id = req.params.id;

        // Support both string IDs and ObjectId IDs
        const query = /^[0-9a-fA-F]{24}$/.test(id)
            ? { _id: new mongoose.Types.ObjectId(id) }
            : { _id: id };

        const user = await User.collection.findOne(query, {
            projection: { password: 0 }
        });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            data: user
        });

    } catch (error) {
        console.log("GET USER ERROR:", error.message);

        res.status(500).json({
            message: error.message
        });
    }
};

// Update User
const updateUser = async (req, res) => {
    try {
        const user = await User.findOneAndUpdate(
            { _id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "User Updated Successfully",
            data: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete User
// Delete User
const deleteUser = async (req, res) => {
    try {
        const user = await User.findOneAndDelete({
            _id: req.params.id
        });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        res.status(200).json({
            message: "User Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Export Functions
module.exports = {
    addUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};