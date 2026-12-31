import { useState } from "react";

const Calendar = ({ events = [] }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const days = [];

    for (let i = 0; i < firstDay; i++) {
        days.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
        days.push(day);
    }

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const monthName = currentDate.toLocaleString("default", {
        month: "long"
    });

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <button onClick={previousMonth}>Previous</button>

                <h3>{monthName} {year}</h3>

                <button onClick={nextMonth}>Next</button>
            </div>

            <div className="calendar-grid">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                        <div className="calendar-day-name" key={day}>
                            {day}
                        </div>
                    )
                )}

                {days.map((day, index) => (
                    <div className="calendar-date" key={index}>
                        {day && (
                            <>
                                <strong>{day}</strong>

                                {events
                                    .filter((event) => {
                                        const eventDate = new Date(event.date);

                                        return (
                                            eventDate.getFullYear() === year &&
                                            eventDate.getMonth() === month &&
                                            eventDate.getDate() === day
                                        );
                                    })
                                    .map((event, eventIndex) => (
                                        <p key={event._id || eventIndex}>
                                            {event.title}
                                        </p>
                                    ))}
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;