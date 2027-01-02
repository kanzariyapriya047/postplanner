
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function ScheduledPosts() {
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
                            post.status === "Scheduled" ||
                            post.postStatus === "Scheduled"
                    )
                );
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load scheduled posts."
                );
            }
        };

        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Scheduled Posts</h2>

            {error && <p>{error}</p>}

            <ManagementTableTools
                records={posts}
                searchKeys={["postTitle", "channelId.channelName", "postCategory"]}
                stats={[
                    { label: "Scheduled Posts", value: posts.length, icon: "clock", tone: "blue" },
                    { label: "Upcoming", value: posts.filter((post) => post.scheduledDate && new Date(post.scheduledDate) >= new Date()).length, icon: "calendar", tone: "green" },
                    { label: "Channels", value: new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean)).size, icon: "share", tone: "purple" }
                ]}
                filters={[{ key: "channelId.channelName", label: "All Channels", options: [...new Set(posts.map((post) => post.channelId?.channelName).filter(Boolean))].map((name) => ({ value: name, label: name })) }]}
                sortOptions={[{ value: "soonest", label: "Sort by: Soonest First", key: "scheduledDate", direction: "asc" }, { value: "latest", label: "Sort by: Latest First", key: "scheduledDate", direction: "desc" }, { value: "title", label: "Sort by: Post Title", key: "postTitle", direction: "asc" }]}
            >{(visiblePosts) => <table className="management-table">
                <thead>
                    <tr>
                        <th>Post Title</th>
                        <th>Channel</th>
                        <th>Scheduled Date</th>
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
                                {post.scheduledDate
                                    ? new Date(post.scheduledDate).toLocaleDateString()
                                    : "N/A"}
                            </td>
                            <td><span className="management-status-badge status-scheduled"><i aria-hidden="true" />{post.status || post.postStatus}</span></td>
                        </tr>
                    ))}
                    {visiblePosts.length === 0 && <tr><td className="management-empty" colSpan="4">No scheduled posts match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default ScheduledPosts;
