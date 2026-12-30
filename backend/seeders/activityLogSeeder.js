
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const ActivityLog = require("../models/ActivityLog");

const activityLogs = [
    {
        _id: "ACT001",
        userId: "USR001",
        activityType: "User Created",
        description: "Admin created a new user account.",
        activityDate: "2026-12-20T09:30:00"
    },
    {
        _id: "ACT002",
        userId: "USR002",
        activityType: "Post Created",
        description: "Content Creator created a new post titled Summer Sale 2026.",
        activityDate: "2026-12-20T10:15:00"
    },
    {
        _id: "ACT003",
        userId: "USR003",
        activityType: "Post Approved",
        description: "Manager approved the post New Product Launch.",
        activityDate: "2026-12-21T11:00:00"
    },
    {
        _id: "ACT004",
        userId: "USR001",
        activityType: "Channel Added",
        description: "Admin added a new Instagram channel.",
        activityDate: "2026-12-21T12:30:00"
    },
    {
        _id: "ACT005",
        userId: "USR002",
        activityType: "Media Uploaded",
        description: "Content Creator uploaded a new promotional image.",
        activityDate: "2026-12-22T14:00:00"
    },
    {
        _id: "ACT006",
        userId: "USR003",
        activityType: "Post Rejected",
        description: "Manager rejected the post Company Promotional Video.",
        activityDate: "2026-12-22T15:30:00"
    },
    {
        _id: "ACT007",
        userId: "USR004",
        activityType: "Feedback Added",
        description: "Client added feedback to a submitted post.",
        activityDate: "2026-12-23T10:45:00"
    }
];

const importData = async () => {
    try {
        await connectDB();

        const operations = activityLogs.map((activity) => ({
            updateOne: {
                filter: { _id: activity._id },
                update: { $set: activity },
                upsert: true
            }
        }));

        await ActivityLog.bulkWrite(operations);

        console.log("ActivityLogs Data Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
