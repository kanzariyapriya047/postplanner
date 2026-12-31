
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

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

            <table border="1" cellPadding="10">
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
                    {history.map((item) => (
                        <tr key={item._id || item.id}>
                            <td>
                                {item.postTitle || item.postId?.postTitle || "N/A"}
                            </td>
                            <td>
                                {item.channelName || item.channelId?.channelName || "N/A"}
                            </td>
                            <td>{item.status || item.postStatus || "N/A"}</td>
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
                </tbody>
            </table>

            {history.length === 0 && !error && (
                <p>No publishing history found.</p>
            )}
        </div>
    );
}

export default PublishingHistory;
