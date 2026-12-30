const express = require("express");

const {
    addMedia,
    getAllMedia,
    getMediaById,
    updateMedia,
    deleteMedia
} = require("../controllers/mediaController");

const router = express.Router();

router.post("/add", addMedia);
router.get("/", getAllMedia);
router.get("/:id", getMediaById);
router.put("/:id", updateMedia);
router.delete("/:id", deleteMedia);

module.exports = router;