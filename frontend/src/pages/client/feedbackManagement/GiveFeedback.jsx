
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function GiveFeedback() {
    const [posts, setPosts] = useState([]);
    const [postId, setPostId] = useState("");
    const [feedbackText, setFeedbackText] = useState("");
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

                setPosts(response.data.data || response.data);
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
                `${API_BASE_URL}/feedback`,
                {
                    postId,
                    feedbackText
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Feedback submitted successfully!");
            setPostId("");
            setFeedbackText("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to submit feedback."
            );
        }
    };

    return (
        <div>
            <h2>Give Feedback</h2>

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
                    <label>Feedback:</label>

                    <textarea
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        placeholder="Write your feedback here"
                        required
                    />
                </div>

                <br />

                <button type="submit">Submit Feedback</button>
            </form>
        </div>
    );
}

export default GiveFeedback;
