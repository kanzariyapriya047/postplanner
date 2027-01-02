
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";
import { AuthContext } from "../../../context/AuthContext";

function PublishManagement() {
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
                    `${API_BASE_URL}/publishing`,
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
                    "Unable to load publishing data."
                );
            }
        };

        fetchPosts();
    }, [logout, navigate, token]);

    return (
        <div>
            <h2>Publishing Management</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={posts}
                searchKeys={["postTitle", "channelId.channelName", "postCategory", "postStatus", "calendarStatus"]}
                stats={[
                    { label: "Total Posts", value: posts.length, icon: "posts", tone: "blue" },
                    { label: "Published", value: posts.filter((post) => (post.status || post.postStatus) === "Published").length, icon: "check", tone: "green" },
                    { label: "Scheduled", value: posts.filter((post) => (post.status || post.postStatus) === "Scheduled").length, icon: "clock", tone: "purple" },
                    { label: "Needs Review", value: posts.filter((post) => (post.status || post.postStatus) === "Pending Approval").length, icon: "alert", tone: "orange" }
                ]}
                filters={[{ key: "status", label: "All Status", matches: (_value, selected, post) => String(post.status || post.postStatus || post.calendarStatus || "") === selected, options: ["Pending Approval", "Approved", "Scheduled", "Published", "Rejected", "Failed"].map((status) => ({ value: status, label: status })) }]}
                sortOptions={[{ value: "newest", label: "Sort by: Newest First", key: "createdDate", direction: "desc" }, { value: "oldest", label: "Sort by: Oldest First", key: "createdDate", direction: "asc" }, { value: "title", label: "Sort by: Post Title", key: "postTitle", direction: "asc" }]}
            >{(visiblePosts) => <table className="management-table">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Status</th>
                        <th>Scheduled Date</th>
                    </tr>
                </thead>

                <tbody>
                    {visiblePosts.map((post) => (
                        <tr key={post._id || post.id}>
                            <td>{post.postTitle || post.postId?.postTitle || "N/A"}</td>
                            <td>{post.channelName || post.channelId?.channelName || "N/A"}</td>
                            <td><span className={`management-status-badge status-${String(post.status || post.postStatus || "unknown").toLowerCase().replaceAll(" ", "-")}`}><i aria-hidden="true" />{post.status || post.postStatus || "N/A"}</span></td>
                            <td>
                                {post.scheduledDate
                                    ? new Date(post.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                        </tr>
                    ))}
                    {visiblePosts.length === 0 && <tr><td className="management-empty" colSpan="4">No posts match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default PublishManagement;
