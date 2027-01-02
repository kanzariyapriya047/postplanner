
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function ScheduledPosts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchScheduledPosts = async () => {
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

                const allPosts = response.data.data || response.data;

                setPosts(
                    allPosts.filter(
                        (item) => item.status === "Scheduled"
                    )
                );
            } catch (error) {
                setError("Unable to load scheduled posts.");
            }
        };

        fetchScheduledPosts();
    }, []);

    return (
        <div>
            <h2>Scheduled Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No scheduled posts found.</p>
            ) : (
                <ManagementTableTools records={posts}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Channel</th>
                            <th>Scheduled Date</th>
                            <th>Scheduled Time</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.postId?.postTitle || "Not available"}
                                </td>

                                <td>
                                    {item.channelId?.channelName || "Not available"}
                                </td>

                                <td>
                                    {item.scheduledDate
                                        ? new Date(item.scheduledDate).toLocaleDateString()
                                        : "Not available"}
                                </td>

                                <td>{item.scheduledTime || "Not available"}</td>

                                <td>{item.status}</td>
                            </tr>
                        ))}
                    </tbody>
                
</table>
                
)}</ManagementTableTools>
            )}
        </div>
    );
}

export default ScheduledPosts;
