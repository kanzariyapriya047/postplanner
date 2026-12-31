
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function RequestChanges() {
    const [posts, setPosts] = useState([]);
    const [postId, setPostId] = useState("");
    const [feedback, setFeedback] = useState("");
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

    const handleRequestChanges = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                `${API_BASE_URL}/approvals`,
                {
                    postId,
                    status: "Changes Requested",
                    comment: feedback
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Changes requested successfully!");
            setPostId("");
            setFeedback("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to request changes."
            );
        }
    };

    return (
        <div>
            <h2>Request Post Changes</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleRequestChanges}>
                <label>Select Post:</label>
                <br /><br />

                <select
                    value={postId}
                    onChange={(e) => setPostId(e.target.value)}
                    required
                >
                    <option value="">Select Post</option>

                    {posts.map((post) => (
                        <option key={post._id} value={post._id}>
                            {post.postTitle}
                        </option>
                    ))}
                </select>

                <br /><br />

                <label>Changes Required:</label>
                <br /><br />

                <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Explain what changes are required"
                    required
                />

                <br /><br />

                <button type="submit" disabled={!postId}>
                    Request Changes
                </button>
            </form>
        </div>
    );
}

export default RequestChanges;
