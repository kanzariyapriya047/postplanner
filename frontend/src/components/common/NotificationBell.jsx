import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";
import { AuthContext } from "../../context/AuthContext";

const NotificationBell = () => {
    const { token } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get(
                    `${API_BASE_URL}/notifications`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setNotifications(response.data.data || response.data || []);
            } catch (error) {
                console.error("Notification error:", error);
            }
        };

        if (token) {
            fetchNotifications();
        }
    }, [token]);

    return (
        <div className="notification-container">
            <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
            >
                🔔 Notifications ({notifications.length})
            </button>

            {showNotifications && (
                <div className="notification-dropdown">
                    <h3>Notifications</h3>

                    {notifications.length > 0 ? (
                        notifications.map((notification, index) => (
                            <div key={notification._id || index}>
                                <p>
                                    {notification.message ||
                                        notification.title ||
                                        "New Notification"}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p>No notifications found.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default NotificationBell;