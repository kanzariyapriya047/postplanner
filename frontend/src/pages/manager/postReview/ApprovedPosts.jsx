
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function ApprovedPosts() {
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
                        (post) => post.postStatus === "Approved"
                    )
                );
            } catch (error) {
                setError("Unable to load approved posts.");
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Approved Posts</h2>

            {error && <p>{error}</p>}

            {posts.length === 0 && !error ? (
                <p>No approved posts found.</p>
            ) : (
                <ManagementTableTools records={posts}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Caption</th>
                            <th>Category</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((post) => (
                            <tr key={post._id}>
                                <td>{post.postTitle}</td>
                                <td>{post.caption}</td>
                                <td>{post.postCategory}</td>
                                <td>{post.postStatus}</td>
                            </tr>
                        ))}
                    </tbody>
                
</table>
                
)}</ManagementTableTools>
            )}
        </div>
    );
}

export default ApprovedPosts;
