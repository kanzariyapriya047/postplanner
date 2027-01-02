
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";
import { AuthContext } from "../../../context/AuthContext";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function PublishedPosts() {
    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            if (!token) {
                navigate("/login", { replace: true, state: { sessionExpired: true } });
                return;
            }

            try {
                const response = await axios.get(
                    `${API_BASE_URL}/publishing/published`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setPosts(response.data.data || response.data);
            } catch (error) {
                if (error.response?.status === 401) {
                    logout();
                    navigate("/login", {
                        replace: true,
                        state: { sessionExpired: true }
                    });
                    return;
                }
                setError(
                    error.response?.data?.message ||
                    "Unable to load published posts."
                );
            }
        };

        fetchPosts();
    }, [logout, navigate, token]);

    return (
        <div>
            <h2>Published Posts</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={posts}
                searchKeys={["postTitle", "channelId.channelName", "postCategory"]}
                stats={[
                    { label: "Published Posts", value: posts.length, icon: "check", tone: "green" },
                    { label: "Channels", value: new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean)).size, icon: "share", tone: "blue" },
                    { label: "Published Today", value: posts.filter((post) => { const date = new Date(post.publishedAt || post.publishedDate); return !Number.isNaN(date.getTime()) && date.toDateString() === new Date().toDateString(); }).length, icon: "calendar", tone: "purple" }
                ]}
                filters={[{ key: "channelId.channelName", label: "All Channels", options: [...new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean))].map((name) => ({ value: name, label: name })) }]}
                sortOptions={[{ value: "newest", label: "Sort by: Newest First", key: "publishedAt", direction: "desc" }, { value: "oldest", label: "Sort by: Oldest First", key: "publishedAt", direction: "asc" }, { value: "title", label: "Sort by: Post Title", key: "postTitle", direction: "asc" }]}
            >{(visiblePosts) => <table className="management-table">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Published Date</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {visiblePosts.map((post) => (
                        <tr key={post._id || post.id}>
                            <td>
                                {post.postTitle || post.postId?.postTitle || "N/A"}
                            </td>
                            <td>
                                {post.channelName || post.channelId?.channelName || "N/A"}
                            </td>
                            <td>
                                {post.publishedAt || post.publishedDate
                                    ? new Date(post.publishedAt || post.publishedDate).toLocaleDateString()
                                    : post.scheduledDate
                                        ? new Date(post.scheduledDate).toLocaleDateString()
                                        : "N/A"}
                            </td>
                            <td><span className="management-status-badge status-published"><i aria-hidden="true" />{post.status || post.postStatus}</span></td>
                        </tr>
                    ))}
                    {visiblePosts.length === 0 && <tr><td className="management-empty" colSpan="4">No published posts match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default PublishedPosts;
