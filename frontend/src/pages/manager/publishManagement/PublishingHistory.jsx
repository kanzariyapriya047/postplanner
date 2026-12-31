
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function PublishingHistory() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPublishingHistory = async () => {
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

                setPosts(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load publishing history.");
            }
        };

        fetchPublishingHistory();
    }, []);

    return (
        <div>
            <h2>Publishing History</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No publishing history found.</p>
            ) : (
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
                        {posts.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.postId?.postTitle ||
                                        item.postTitle ||
                                        "Not available"}
                                </td>

                                <td>
                                    {item.channelId?.channelName ||
                                        item.channelId ||
                                        "Not available"}
                                </td>

                                <td>{item.status || item.postStatus}</td>

                                <td>
                                    {item.scheduledDate
                                        ? new Date(item.scheduledDate).toLocaleDateString()
                                        : "Not available"}
                                </td>

                                <td>
                                    {item.publishedDate
                                        ? new Date(item.publishedDate).toLocaleDateString()
                                        : "Not available"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PublishingHistory;
