import { createContext, useState } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const addNotification = (message, type = "info") => {
        const newNotification = {
            id: Date.now(),
            message,
            type,
            date: new Date()
        };

        setNotifications((previous) => [
            newNotification,
            ...previous
        ]);
    };

    const removeNotification = (id) => {
        setNotifications((previous) =>
            previous.filter((item) => item.id !== id)
        );
    };

    const clearNotifications = () => {
        setNotifications([]);
    };

    return (
        <NotificationContext.Provider
            value={{
                notifications,
                addNotification,
                removeNotification,
                clearNotifications
            }}
        >
            {children}
        </NotificationContext.Provider>
    );
};

export default NotificationProvider;