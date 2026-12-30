const express = require("express");

const {
    addCalendar,
    getAllCalendars,
    getCalendarById,
    updateCalendar,
    deleteCalendar
} = require("../controllers/calendarController");

const router = express.Router();

router.post("/add", addCalendar);
router.get("/", getAllCalendars);
router.get("/:id", getCalendarById);
router.put("/:id", updateCalendar);
router.delete("/:id", deleteCalendar);

module.exports = router;