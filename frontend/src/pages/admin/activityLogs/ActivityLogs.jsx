
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ActivityLogs() {
    const [logs, setLogs] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/activity-logs`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setLogs(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load activity logs."
                );
            }
        };

        fetchLogs();
    }, []);

    return (
        <div>
            <h2>Activity Logs</h2>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Activity Type</th>
                        <th>Description</th>
                        <th>Activity Date</th>
                    </tr>
                </thead>

                <tbody>
                    {logs.map((log) => (
                        <tr key={log._id || log.id}>
                            <td>
                                {log.userId?.name || log.userName || "N/A"}
                            </td>
                            <td>{log.activityType}</td>
                            <td>{log.description}</td>
                            <td>
                                {log.activityDate
                                    ? new Date(log.activityDate).toLocaleString()
                                    : "N/A"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {logs.length === 0 && !error && (
                <p>No activity logs found.</p>
            )}
        </div>
    );
}

export default ActivityLogs;
