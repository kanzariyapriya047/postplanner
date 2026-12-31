
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ScheduledPosts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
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

                const allPosts = response.data.data || response.data;

                setPosts(
                    allPosts.filter(
                        (post) =>
                            post.status === "Scheduled" ||
                            post.postStatus === "Scheduled"
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load scheduled posts."
                );
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Scheduled Posts</h2>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Scheduled Date</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {posts.map((post) => (
                        <tr key={post._id || post.id}>
                            <td>
                                {post.postTitle || post.postId?.postTitle || "N/A"}
                            </td>
                            <td>
                                {post.channelName || post.channelId?.channelName || "N/A"}
                            </td>
                            <td>
                                {post.scheduledDate
                                    ? new Date(post.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                            <td>{post.status || post.postStatus}</td>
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

export default ScheduledPosts;
