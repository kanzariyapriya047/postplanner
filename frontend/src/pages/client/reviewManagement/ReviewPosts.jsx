
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ReviewPosts() {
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

                const allPosts = response.data.data || response.data;

                setPosts(
                    allPosts.filter(
                        (post) => post.postStatus === "Pending Approval"
                    )
                );
            } catch (error) {
                setError("Unable to load posts for review.");
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Review Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No posts are waiting for review.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Caption</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {posts.map((post) => (
                            <tr key={post._id}>
                                <td>{post.postTitle}</td>
                                <td>{post.caption}</td>
                                <td>{post.postStatus}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ReviewPosts;
