
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function RequestChanges() {
    const [posts, setPosts] = useState([]);
    const [postId, setPostId] = useState("");
    const [feedback, setFeedback] = useState("");
    const [message, setMessage] = useState("");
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
                setError("Unable to load posts.");
            }
        };

        fetchPosts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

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

            setMessage("Change request submitted successfully!");
            setPostId("");
            setFeedback("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to submit change request."
            );
        }
    };

    return (
        <div>
            <h2>Request Changes</h2>

            {message && <p>{message}</p>}
            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Select Post:</label>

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
                </div>

                <br />

                <div>
                    <label>Describe Required Changes:</label>

                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Enter your feedback"
                        required
                    />
                </div>

                <br />

                <button type="submit">Submit Request</button>
            </form>
        </div>
    );
}

export default RequestChanges;
