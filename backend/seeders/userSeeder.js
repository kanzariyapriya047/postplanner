
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../models/User");

const users = [
    {
        name: "Rahul Patel",
        email: "rahul@gmail.com",
        password: "admin123",
        mobileNumber: "9876543210",
        role: "Admin",
        profileImage: "uploads/rahul.jpg",
        status: "Active",
        createdDate: "2026-12-25"
    },
    {
        name: "Priya Shah",
        email: "priya@gmail.com",
        password: "creator123",
        mobileNumber: "9876543211",
        role: "Creator",
        profileImage: "uploads/priya.jpg",
        status: "Active",
        createdDate: "2026-12-25"
    },
    {
        name: "Amit Mehta",
        email: "amit@gmail.com",
        password: "manager123",
        mobileNumber: "9876543212",
        role: "Manager",
        profileImage: "uploads/amit.jpg",
        status: "Active",
        createdDate: "2026-12-25"
    },
    {
        name: "Neha Joshi",
        email: "neha@gmail.com",
        password: "client123",
        mobileNumber: "9876543213",
        role: "Client",
        profileImage: "uploads/neha.jpg",
        status: "Inactive",
        createdDate: "2026-12-25"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Hash passwords before storing
        const hashedUsers = await Promise.all(
            users.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, 10)
            }))
        );

        // Insert or update users
        const operations = hashedUsers.map(({ _id, ...user }) => ({
            updateOne: {
                filter: { email: user.email },
                // Seed accounts that do not exist yet without resetting credentials
                // for users who may have changed their password.
                update: { $setOnInsert: user },
                upsert: true
            }
        }));

        await User.bulkWrite(operations);

        console.log("Users Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error.message);
        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
