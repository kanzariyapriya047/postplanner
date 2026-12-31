
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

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

            <table border="1" cellPadding="10">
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
                    {posts.map((item) => (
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
                            <td>{item.status || "N/A"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {posts.length === 0 && !error && (
                <p>No scheduled posts found.</p>
            )}
        </div>
    );
}

export default PostCalendar;
