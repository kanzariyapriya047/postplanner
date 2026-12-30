
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Channel = require("../models/Channel");

const channels = [
    {
        _id: "CH001",
        channelName: "Instagram",
        channelType: "Social Media",
        channelURL: "https://www.instagram.com/",
        channelLogo: "uploads/instagram.png",
        description: "Platform for sharing photos, videos and reels.",
        createdBy: "USR001",
        status: "Active"
    },
    {
        _id: "CH002",
        channelName: "Facebook",
        channelType: "Social Media",
        channelURL: "https://www.facebook.com/",
        channelLogo: "uploads/facebook.png",
        description: "Platform for sharing posts, images, videos and updates.",
        createdBy: "USR001",
        status: "Active"
    },
    {
        _id: "CH003",
        channelName: "LinkedIn",
        channelType: "Professional Networking",
        channelURL: "https://www.linkedin.com/",
        channelLogo: "uploads/linkedin.png",
        description: "Professional platform for business and career updates.",
        createdBy: "USR001",
        status: "Active"
    },
    {
        _id: "CH004",
        channelName: "YouTube",
        channelType: "Video Sharing",
        channelURL: "https://www.youtube.com/",
        channelLogo: "uploads/youtube.png",
        description: "Platform for uploading and sharing videos and shorts.",
        createdBy: "USR001",
        status: "Active"
    },
    {
        _id: "CH005",
        channelName: "X (Twitter)",
        channelType: "Microblogging",
        channelURL: "https://x.com/",
        channelLogo: "uploads/x.png",
        description: "Platform for sharing short posts, news and updates.",
        createdBy: "USR001",
        status: "Inactive"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Insert or update channel records
        const operations = channels.map((channel) => ({
            updateOne: {
                filter: { _id: channel._id },
                update: { $set: channel },
                upsert: true
            }
        }));

        await Channel.bulkWrite(operations);

        console.log("Channels Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Channel Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
