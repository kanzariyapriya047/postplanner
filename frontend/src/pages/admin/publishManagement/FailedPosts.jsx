
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function FailedPosts() {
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
                            post.calendarStatus === "Failed" ||
                            post.status === "Failed" ||
                            post.postStatus === "Failed"
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load failed posts."
                );
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Failed Posts</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={posts}
                searchKeys={["postTitle", "channelId.channelName", "postCategory"]}
                stats={[
                    { label: "Failed Posts", value: posts.length, icon: "alert", tone: "red" },
                    { label: "Affected Channels", value: new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean)).size, icon: "share", tone: "orange" },
                    { label: "Failure Records", value: posts.filter((post) => post.calendarStatus === "Failed").length, icon: "activity", tone: "purple" }
                ]}
                filters={[{ key: "channelId.channelName", label: "All Channels", options: [...new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean))].map((name) => ({ value: name, label: name })) }]}
                sortOptions={[{ value: "newest", label: "Sort by: Newest First", key: "scheduledDate", direction: "desc" }, { value: "oldest", label: "Sort by: Oldest First", key: "scheduledDate", direction: "asc" }, { value: "title", label: "Sort by: Post Title", key: "postTitle", direction: "asc" }]}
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
                            <td>
                                {post.postTitle || post.postId?.postTitle || "N/A"}
                            </td>
                            <td>
                                {post.channelName || post.channelId?.channelName || "N/A"}
                            </td>
                            <td><span className="management-status-badge status-failed"><i aria-hidden="true" />{post.calendarStatus || post.status || post.postStatus}</span></td>
                            <td>
                                {post.scheduledDate
                                    ? new Date(post.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                        </tr>
                    ))}
                    {visiblePosts.length === 0 && <tr><td className="management-empty" colSpan="4">No failed posts match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default FailedPosts;
