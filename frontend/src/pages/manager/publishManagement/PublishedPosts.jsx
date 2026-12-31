
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function PublishedPosts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPublishedPosts = async () => {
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
                        (item) =>
                            item.status === "Published" ||
                            item.postStatus === "Published"
                    )
                );
            } catch (error) {
                setError("Unable to load published posts.");
            }
        };

        fetchPublishedPosts();
    }, []);

    return (
        <div>
            <h2>Published Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No published posts found.</p>
            ) : (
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

                                <td>
                                    {item.publishedDate
                                        ? new Date(item.publishedDate).toLocaleDateString()
                                        : "Not available"}
                                </td>

                                <td>{item.status || item.postStatus}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PublishedPosts;
