
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function Drafts() {
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDrafts = async () => {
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
                        (post) => post.postStatus === "Draft"
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load drafts."
                );
            }
        };

        fetchDrafts();
    }, []);

    return (
        <div>
            <h2>My Draft Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No draft posts found.</p>
            ) : (
                <ManagementTableTools records={posts}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Caption</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((post) => (
                            <tr key={post._id}>
                                <td>{post.postTitle}</td>
                                <td>{post.caption}</td>
                                <td>{post.postCategory}</td>
                                <td>
                                    <Link to={`/creator/posts/view/${post._id}`}>
                                        View
                                    </Link>
                                    {" | "}
                                    <Link to={`/creator/posts/edit/${post._id}`}>
                                        Edit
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

export default Drafts;
