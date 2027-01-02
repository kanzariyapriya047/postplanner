
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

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

            <ManagementTableTools
                records={logs}
                searchKeys={["userId.name", "userName", "activityType", "description"]}
                stats={[
                    { label: "Total Events", value: logs.length, icon: "activity", tone: "blue" },
                    { label: "Users Involved", value: new Set(logs.map((log) => log.userId?._id || log.userName || log.userId).filter(Boolean)).size, icon: "users", tone: "purple" },
                    { label: "Event Types", value: new Set(logs.map((log) => log.activityType).filter(Boolean)).size, icon: "grid", tone: "teal" },
                    { label: "Today", value: logs.filter((log) => { const date = new Date(log.activityDate); return !Number.isNaN(date.getTime()) && date.toDateString() === new Date().toDateString(); }).length, icon: "calendar", tone: "green" }
                ]}
                filters={[{ key: "activityType", label: "All Activity Types", options: [...new Set(logs.map((log) => log.activityType).filter(Boolean))].map((type) => ({ value: type, label: type })) }]}
                sortOptions={[{ value: "newest", label: "Sort by: Newest First", key: "activityDate", direction: "desc" }, { value: "oldest", label: "Sort by: Oldest First", key: "activityDate", direction: "asc" }, { value: "user", label: "Sort by: User", key: "userId.name", direction: "asc" }]}
            >{(visibleLogs) => <table className="management-table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Activity Type</th>
                        <th>Description</th>
                        <th>Activity Date</th>
                    </tr>
                </thead>

                <tbody>
                    {visibleLogs.map((log) => (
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
                    {visibleLogs.length === 0 && <tr><td className="management-empty" colSpan="4">No activity records match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default ActivityLogs;
