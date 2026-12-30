
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Post = require("../models/Post");

const posts = [
    {
        _id: "POST001",
        postTitle: "Summer Sale 2026",
        caption: "Get amazing discounts on our summer collection. Shop now!",
        mediaId: "MED001",
        channelId: "CH001",
        createdBy: "USR002",
        postCategory: "Promotional",
        postStatus: "Pending Approval",
        createdDate: "2026-12-25"
    },
    {
        _id: "POST002",
        postTitle: "New Product Launch",
        caption: "Introducing our latest products. Explore our new collection today!",
        mediaId: "MED002",
        channelId: "CH002",
        createdBy: "USR002",
        postCategory: "Product Promotion",
        postStatus: "Approved",
        createdDate: "2026-12-25"
    },
    {
        _id: "POST003",
        postTitle: "Brand Introduction",
        caption: "Know more about our brand, our journey and our services.",
        mediaId: "MED004",
        channelId: "CH003",
        createdBy: "USR002",
        postCategory: "Informational",
        postStatus: "Published",
        createdDate: "2026-12-25"
    },
    {
        _id: "POST004",
        postTitle: "Festival Special Offer",
        caption: "Celebrate the festival with exciting special offers!",
        mediaId: "MED005",
        channelId: "CH001",
        createdBy: "USR002",
        postCategory: "Festival",
        postStatus: "Scheduled",
        createdDate: "2026-12-25"
    },
    {
        _id: "POST005",
        postTitle: "Company Promotional Video",
        caption: "Watch our latest brand promotion video.",
        mediaId: "MED006",
        channelId: "CH004",
        createdBy: "USR002",
        postCategory: "Video Promotion",
        postStatus: "Rejected",
        createdDate: "2026-12-25"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Insert or update post records
        const operations = posts.map((post) => ({
            updateOne: {
                filter: { _id: post._id },
                update: { $set: post },
                upsert: true
            }
        }));

        await Post.bulkWrite(operations);

        console.log("Posts Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Post Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
