const Media = require("../models/Media");

// Add Media
const addMedia = async (req, res) => {
    try {
        const media = new Media(req.body);
        const savedMedia = await media.save();

        res.status(201).json({
            message: "Media Added Successfully",
            data: savedMedia
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Media
const getAllMedia = async (req, res) => {
    try {
        const media = await Media.find();

        res.status(200).json({
            message: "Media Fetched Successfully",
            data: media
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Media By ID
const getMediaById = async (req, res) => {
    try {
        const media = await Media.findById(req.params.id);

        if (!media) {
            return res.status(404).json({
                message: "Media Not Found"
            });
        }

        res.status(200).json({ data: media });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Media
const updateMedia = async (req, res) => {
    try {
        const media = await Media.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!media) {
            return res.status(404).json({
                message: "Media Not Found"
            });
        }

        res.status(200).json({
            message: "Media Updated Successfully",
            data: media
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Media
const deleteMedia = async (req, res) => {
    try {
        const media = await Media.findByIdAndDelete(req.params.id);

        if (!media) {
            return res.status(404).json({
                message: "Media Not Found"
            });
        }

        res.status(200).json({
            message: "Media Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addMedia,
    getAllMedia,
    getMediaById,
    updateMedia,
    deleteMedia
};