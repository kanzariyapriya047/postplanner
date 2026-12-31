
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function PublishedPosts() {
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
                            post.status === "Published" ||
                            post.postStatus === "Published"
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load published posts."
                );
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Published Posts</h2>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Published Date</th>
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
                                {post.publishedDate
                                    ? new Date(post.publishedDate).toLocaleDateString()
                                    : post.scheduledDate
                                        ? new Date(post.scheduledDate).toLocaleDateString()
                                        : "N/A"}
                            </td>
                            <td>{post.status || post.postStatus}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {posts.length === 0 && !error && (
                <p>No published posts found.</p>
            )}
        </div>
    );
}

export default PublishedPosts;
