
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Media = require("../models/Media");

const media = [
    {
        _id: "MED001",
        fileName: "summer_sale.jpg",
        fileType: "Image",
        fileURL: "uploads/media/summer_sale.jpg",
        uploadedBy: "USR002",
        uploadedDate: "2026-12-25"
    },
    {
        _id: "MED002",
        fileName: "product_launch.png",
        fileType: "Image",
        fileURL: "uploads/media/product_launch.png",
        uploadedBy: "USR002",
        uploadedDate: "2026-12-25"
    },
    {
        _id: "MED003",
        fileName: "new_product_video.mp4",
        fileType: "Video",
        fileURL: "uploads/media/new_product_video.mp4",
        uploadedBy: "USR002",
        uploadedDate: "2026-12-25"
    },
    {
        _id: "MED004",
        fileName: "company_logo.png",
        fileType: "Image",
        fileURL: "uploads/media/company_logo.png",
        uploadedBy: "USR001",
        uploadedDate: "2026-12-25"
    },
    {
        _id: "MED005",
        fileName: "festival_offer.jpg",
        fileType: "Image",
        fileURL: "uploads/media/festival_offer.jpg",
        uploadedBy: "USR002",
        uploadedDate: "2026-12-25"
    },
    {
        _id: "MED006",
        fileName: "brand_promotion.mp4",
        fileType: "Video",
        fileURL: "uploads/media/brand_promotion.mp4",
        uploadedBy: "USR002",
        uploadedDate: "2026-12-25"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Insert or update media records
        const operations = media.map((item) => ({
            updateOne: {
                filter: { _id: item._id },
                update: { $set: item },
                upsert: true
            }
        }));

        await Media.bulkWrite(operations);

        console.log("Media Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Media Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
