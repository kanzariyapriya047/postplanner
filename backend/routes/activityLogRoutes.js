const express = require("express");

const {
    addActivityLog,
    getAllActivityLogs,
    getActivityLogById,
    deleteActivityLog
} = require("../controllers/activityLogController");

const router = express.Router();


router.post("/add", addActivityLog);
router.get("/", getAllActivityLogs);
router.get("/:id", getActivityLogById);
router.delete("/:id", deleteActivityLog);

module.exports = router;