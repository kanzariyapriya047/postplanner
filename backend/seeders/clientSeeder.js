
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Client = require("../models/Client");

const clients = [
    {
        _id: "CL001",
        clientName: "Aarav Patel",
        email: "aarav@gmail.com",
        mobileNumber: "9876543210",
        companyName: "Patel Fashion Store",
        address: "Ahmedabad, Gujarat, India",
        status: "Active"
    },
    {
        _id: "CL002",
        clientName: "Priya Shah",
        email: "priya@gmail.com",
        mobileNumber: "9876543211",
        companyName: "Shah Food Products",
        address: "Rajkot, Gujarat, India",
        status: "Active"
    },
    {
        _id: "CL003",
        clientName: "Rohan Mehta",
        email: "rohan@gmail.com",
        mobileNumber: "9876543212",
        companyName: "Mehta Electronics",
        address: "Surat, Gujarat, India",
        status: "Active"
    },
    {
        _id: "CL004",
        clientName: "Neha Joshi",
        email: "neha@gmail.com",
        mobileNumber: "9876543213",
        companyName: "Joshi Beauty Studio",
        address: "Vadodara, Gujarat, India",
        status: "Inactive"
    },
    {
        _id: "CL005",
        clientName: "Karan Desai",
        email: "karan@gmail.com",
        mobileNumber: "9876543214",
        companyName: "Desai Digital Solutions",
        address: "Gandhinagar, Gujarat, India",
        status: "Active"
    }
];

const importData = async () => {
    try {
        await connectDB();

        // Insert or update client records
        const operations = clients.map((client) => ({
            updateOne: {
                filter: { _id: client._id },
                update: { $set: client },
                upsert: true
            }
        }));

        await Client.bulkWrite(operations);

        console.log("Clients Seeded Successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.log("Client Seeder Error:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

importData();
