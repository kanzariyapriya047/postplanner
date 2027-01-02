
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function PendingPosts() {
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
                setError("Unable to load pending posts.");
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Pending Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No pending posts found.</p>
            ) : (
                <ManagementTableTools records={posts}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Caption</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((post) => (
                            <tr key={post._id}>
                                <td>{post.postTitle}</td>
                                <td>{post.caption}</td>
                                <td>{post.postCategory}</td>
                                <td>{post.postStatus}</td>
                                <td>
                                    <Link to={`/manager/posts/view/${post._id}`}>
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                
</table>
                
)}</ManagementTableTools>
            )}
        </div>
    );
}

export default PendingPosts;
