
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Comment = require("../models/Comment");

const comments = [
    {
        _id: "COM001",
        postId: "POST001",
        userId: "USR003",
        commentText: "The post looks good. Approved for publishing.",
        createdDate: "2026-12-25"
    },
    {
        _id: "COM002",
        postId: "POST002",
        userId: "USR003",
        commentText: "Please add more product details in the caption.",
        createdDate: "2026-12-25"
    },
    {
        _id: "COM003",
        postId: "POST003",
        userId: "USR004",
        commentText: "The design looks attractive. I like this post.",
        createdDate: "2026-12-25"
    },
    {
        _id: "COM004",
        postId: "POST004",
        userId: "USR003",
        commentText: "Please change the image before submitting again.",
        createdDate: "2026-12-25"
    },
    {
        _id: "COM005",
        postId: "POST005",
        userId: "USR004",
        commentText: "Please make the video more informative.",
        createdDate: "2026-12-25"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Insert or update comment records
        const operations = comments.map((comment) => ({
            updateOne: {
                filter: { _id: comment._id },
                update: { $set: comment },
                upsert: true
            }
        }));

        await Comment.bulkWrite(operations);

        console.log("Comments Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Comment Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
