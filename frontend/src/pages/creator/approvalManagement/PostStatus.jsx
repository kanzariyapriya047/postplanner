
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function PostStatus() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/posts`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setPosts(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load post status.");
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Post Approval Status</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No posts found.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Category</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {posts.map((post) => (
                            <tr key={post._id}>
                                <td>{post.postTitle}</td>
                                <td>{post.postCategory}</td>
                                <td>{post.postStatus}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PostStatus;
