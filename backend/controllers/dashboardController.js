const User = require("../models/User");
const Client = require("../models/Client");
const Post = require("../models/Post");
const Channel = require("../models/Channel");

// Get Dashboard Statistics
const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalClients = await Client.countDocuments();
        const totalPosts = await Post.countDocuments();
        const totalChannels = await Channel.countDocuments();

        const publishedPosts = await Post.countDocuments({
            status: "Published"
        });

        const pendingPosts = await Post.countDocuments({
            status: "Pending"
        });

        res.status(200).json({
            message: "Dashboard Data Fetched Successfully",
            data: {
                totalUsers,
                totalClients,
                totalPosts,
                totalChannels,
                publishedPosts,
                pendingPosts
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};