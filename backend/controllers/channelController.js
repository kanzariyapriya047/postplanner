const Channel = require("../models/Channel");

// Add Channel
const addChannel = async (req, res) => {
    try {
        const channel = new Channel(req.body);
        const savedChannel = await channel.save();

        res.status(201).json({
            message: "Channel Added Successfully",
            data: savedChannel
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Channels
const getAllChannels = async (req, res) => {
    try {
        const channels = await Channel.find();

        res.status(200).json({
            message: "Channels Fetched Successfully",
            data: channels
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Channel By ID
const getChannelById = async (req, res) => {
    try {
        const channel = await Channel.findById(req.params.id);

        if (!channel) {
            return res.status(404).json({
                message: "Channel Not Found"
            });
        }

        res.status(200).json({ data: channel });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Channel
const updateChannel = async (req, res) => {
    try {
        const channel = await Channel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!channel) {
            return res.status(404).json({
                message: "Channel Not Found"
            });
        }

        res.status(200).json({
            message: "Channel Updated Successfully",
            data: channel
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Channel
const deleteChannel = async (req, res) => {
    try {
        const channel = await Channel.findByIdAndDelete(req.params.id);

        if (!channel) {
            return res.status(404).json({
                message: "Channel Not Found"
            });
        }

        res.status(200).json({
            message: "Channel Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addChannel,
    getAllChannels,
    getChannelById,
    updateChannel,
    deleteChannel
};