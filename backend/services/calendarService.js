const Calendar = require("../models/Calendar");

// Create Calendar Entry
const createCalendarService = async (calendarData) => {
    const calendar = await Calendar.create(calendarData);
    return calendar;
};

// Get All Calendar Entries
const getAllCalendarsService = async () => {
    const calendars = await Calendar.find()
        .populate("postId", "postTitle")
        .populate("channelId", "channelName");
    return calendars;
};

// Get Calendar By ID
const getCalendarByIdService = async (calendarId) => {
    const calendar = await Calendar.findById(calendarId);

    if (!calendar) {
        throw new Error("Calendar Entry Not Found");
    }

    return calendar;
};

// Update Calendar Entry
const updateCalendarService = async (calendarId, calendarData) => {
    const calendar = await Calendar.findByIdAndUpdate(
        calendarId,
        calendarData,
        { new: true, runValidators: true }
    );

    if (!calendar) {
        throw new Error("Calendar Entry Not Found");
    }

    return calendar;
};

// Delete Calendar Entry
const deleteCalendarService = async (calendarId) => {
    const calendar = await Calendar.findByIdAndDelete(calendarId);

    if (!calendar) {
        throw new Error("Calendar Entry Not Found");
    }

    return calendar;
};

// Export Services
module.exports = {
    createCalendarService,
    getAllCalendarsService,
    getCalendarByIdService,
    updateCalendarService,
    deleteCalendarService
};