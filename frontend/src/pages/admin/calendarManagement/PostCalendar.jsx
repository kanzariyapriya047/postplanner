
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function PostCalendar() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCalendar = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/calendar`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setPosts(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load calendar."
                );
            }
        };

        fetchCalendar();
    }, []);

    return (
        <div>
            <h2>Post Calendar</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={posts}
                searchKeys={["postId.postTitle", "channelId.channelName", "status"]}
                stats={[
                    { label: "Calendar Items", value: posts.length, icon: "calendar", tone: "blue" },
                    { label: "Scheduled", value: posts.filter((item) => item.status === "Scheduled").length, icon: "clock", tone: "purple" },
                    { label: "Published", value: posts.filter((item) => item.status === "Published").length, icon: "check", tone: "green" },
                    { label: "Failed", value: posts.filter((item) => item.status === "Failed").length, icon: "alert", tone: "red" }
                ]}
                filters={[{ key: "status", label: "All Status", options: ["Scheduled", "Published", "Failed"].map((status) => ({ value: status, label: status })) }, { key: "channelId.channelName", label: "All Channels", options: [...new Set(posts.map((item) => item.channelId?.channelName).filter(Boolean))].map((name) => ({ value: name, label: name })) }]}
                sortOptions={[{ value: "soonest", label: "Sort by: Soonest First", key: "scheduledDate", direction: "asc" }, { value: "latest", label: "Sort by: Latest First", key: "scheduledDate", direction: "desc" }, { value: "title", label: "Sort by: Post Title", key: "postId.postTitle", direction: "asc" }]}
            >{(visiblePosts) => <table className="management-table">
                <thead>
                    <tr>
                        <th>Post</th>
                        <th>Channel</th>
                        <th>Scheduled Date</th>
                        <th>Scheduled Time</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {visiblePosts.map((item) => (
                        <tr key={item._id || item.id}>
                            <td>
                                {item.postId?.postTitle || item.postTitle || "N/A"}
                            </td>
                            <td>
                                {item.channelId?.channelName || item.channelName || "N/A"}
                            </td>
                            <td>
                                {item.scheduledDate
                                    ? new Date(item.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                            <td>{item.scheduledTime || "N/A"}</td>
                            <td><span className={`management-status-badge status-${String(item.status || "unknown").toLowerCase()}`}><i aria-hidden="true" />{item.status || "N/A"}</span></td>
                        </tr>
                    ))}
                    {visiblePosts.length === 0 && <tr><td className="management-empty" colSpan="5">No calendar items match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default PostCalendar;
