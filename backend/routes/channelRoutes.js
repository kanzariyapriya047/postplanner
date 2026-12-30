const express = require("express");

const {
    addChannel,
    getAllChannels,
    getChannelById,
    updateChannel,
    deleteChannel
} = require("../controllers/channelController");

const router = express.Router();

router.post("/add", addChannel);
router.get("/", getAllChannels);
router.get("/:id", getChannelById);
router.put("/:id", updateChannel);
router.delete("/:id", deleteChannel);

module.exports = router;