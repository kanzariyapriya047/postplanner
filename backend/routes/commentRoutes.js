const express = require("express");

const {
    addComment,
    getAllComments,
    getCommentById,
    updateComment,
    deleteComment
} = require("../controllers/commentController");

const router = express.Router();

router.post("/add", addComment);
router.get("/", getAllComments);
router.get("/:id", getCommentById);
router.put("/:id", updateComment);
router.delete("/:id", deleteComment);

module.exports = router;