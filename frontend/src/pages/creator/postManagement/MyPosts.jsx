
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function MyPosts() {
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
                setError(
                    error.response?.data?.message ||
                    "Unable to load posts."
                );
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>My Posts</h2>

            <Link to="/creator/posts/create">
                <button>Create New Post</button>
            </Link>

            {error && <p>{error}</p>}

            <ManagementTableTools records={posts}>{(visibleRows) => (
<table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Caption</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {visibleRows.map((post) => (
                        <tr key={post._id || post.id}>
                            <td>{post.postTitle}</td>
                            <td>{post.caption}</td>
                            <td>{post.postCategory}</td>
                            <td>{post.postStatus}</td>
                            <td>
                                <Link to={`/creator/posts/view/${post._id || post.id}`}>
                                    View
                                </Link>
                                {" | "}
                                <Link to={`/creator/posts/edit/${post._id || post.id}`}>
                                    Edit
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            
</table>
            
)}</ManagementTableTools>

            {posts.length === 0 && !error && (
                <p>No posts found.</p>
            )}
        </div>
    );
}

export default MyPosts;
