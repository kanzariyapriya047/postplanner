
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Calendar = require("../models/Calendar");

const calendars = [
    {
        _id: "CAL001",
        postId: "POST001",
        channelId: "CH001",
        scheduledDate: "2026-12-26",
        scheduledTime: "10:00 AM",
        status: "Scheduled"
    },
    {
        _id: "CAL002",
        postId: "POST002",
        channelId: "CH002",
        scheduledDate: "2026-12-27",
        scheduledTime: "12:30 PM",
        status: "Scheduled"
    },
    {
        _id: "CAL003",
        postId: "POST003",
        channelId: "CH003",
        scheduledDate: "2026-12-28",
        scheduledTime: "03:00 PM",
        status: "Published"
    },
    {
        _id: "CAL004",
        postId: "POST004",
        channelId: "CH001",
        scheduledDate: "2026-12-29",
        scheduledTime: "06:00 PM",
        status: "Scheduled"
    },
    {
        _id: "CAL005",
        postId: "POST005",
        channelId: "CH004",
        scheduledDate: "2026-12-30",
        scheduledTime: "11:00 AM",
        status: "Failed"
    }
];

const importData = async () => {
    try {
        await connectDB();

        const operations = calendars.map((calendar) => ({
            updateOne: {
                filter: { _id: calendar._id },
                update: { $set: calendar },
                upsert: true
            }
        }));

        await Calendar.bulkWrite(operations);

        console.log("Calendar Data Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
