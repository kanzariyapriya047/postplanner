const {
    createCalendarService,
    getAllCalendarsService,
    getCalendarByIdService,
    updateCalendarService,
    deleteCalendarService
} = require("../services/calendarService");

// Add Calendar Entry
const addCalendar = async (req, res) => {
    try {
        const calendar = await createCalendarService(req.body);

        res.status(201).json({
            message: "Calendar Entry Added Successfully",
            data: calendar
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Calendar Entries
const getAllCalendars = async (req, res) => {
    try {
        const calendars = await getAllCalendarsService();

        res.status(200).json({
            message: "Calendar Entries Fetched Successfully",
            data: calendars
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Calendar By ID
const getCalendarById = async (req, res) => {
    try {
        const calendar = await getCalendarByIdService(req.params.id);

        res.status(200).json({
            data: calendar
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Update Calendar Entry
const updateCalendar = async (req, res) => {
    try {
        const calendar = await updateCalendarService(
            req.params.id,
            req.body
        );

        res.status(200).json({
            message: "Calendar Entry Updated Successfully",
            data: calendar
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Delete Calendar Entry
const deleteCalendar = async (req, res) => {
    try {
        await deleteCalendarService(req.params.id);

        res.status(200).json({
            message: "Calendar Entry Deleted Successfully"
        });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Export Functions
module.exports = {
    addCalendar,
    getAllCalendars,
    getCalendarById,
    updateCalendar,
    deleteCalendar
};