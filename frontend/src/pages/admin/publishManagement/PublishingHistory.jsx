
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function PublishingHistory() {
    const [history, setHistory] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/publishing`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setHistory(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load publishing history."
                );
            }
        };

        fetchHistory();
    }, []);

    return (
        <div>
            <h2>Publishing History</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={history}
                searchKeys={["postTitle", "channelId.channelName", "postCategory"]}
                stats={[
                    { label: "Total Records", value: history.length, icon: "history", tone: "blue" },
                    { label: "Published", value: history.filter((item) => (item.calendarStatus || item.status || item.postStatus) === "Published").length, icon: "check", tone: "green" },
                    { label: "Scheduled", value: history.filter((item) => (item.calendarStatus || item.status || item.postStatus) === "Scheduled").length, icon: "clock", tone: "purple" },
                    { label: "Failed", value: history.filter((item) => (item.calendarStatus || item.status || item.postStatus) === "Failed").length, icon: "alert", tone: "red" }
                ]}
                filters={[{ key: "status", label: "All Status", matches: (_value, selected, item) => String(item.calendarStatus || item.status || item.postStatus || "") === selected, options: ["Pending Approval", "Approved", "Scheduled", "Published", "Rejected", "Failed"].map((status) => ({ value: status, label: status })) }]}
                sortOptions={[{ value: "newest", label: "Sort by: Newest First", key: "createdDate", direction: "desc" }, { value: "oldest", label: "Sort by: Oldest First", key: "createdDate", direction: "asc" }, { value: "title", label: "Sort by: Post Title", key: "postTitle", direction: "asc" }]}
            >{(visibleHistory) => <table className="management-table">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Status</th>
                        <th>Scheduled Date</th>
                        <th>Published Date</th>
                    </tr>
                </thead>

                <tbody>
                    {visibleHistory.map((item) => (
                        <tr key={item._id || item.id}>
                            <td>
                                {item.postTitle || item.postId?.postTitle || "N/A"}
                            </td>
                            <td>
                                {item.channelName || item.channelId?.channelName || "N/A"}
                            </td>
                            <td><span className={`management-status-badge status-${String(item.calendarStatus || item.status || item.postStatus || "unknown").toLowerCase().replaceAll(" ", "-")}`}><i aria-hidden="true" />{item.calendarStatus || item.status || item.postStatus || "N/A"}</span></td>
                            <td>
                                {item.scheduledDate
                                    ? new Date(item.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                            <td>
                                {item.publishedDate
                                    ? new Date(item.publishedDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                        </tr>
                    ))}
                    {visibleHistory.length === 0 && <tr><td className="management-empty" colSpan="5">No publishing records match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default PublishingHistory;
