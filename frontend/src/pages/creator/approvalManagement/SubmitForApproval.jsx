
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function SubmitForApproval() {
    const [posts, setPosts] = useState([]);
    const [postId, setPostId] = useState("");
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
                        (post) => post.postStatus === "Draft"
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

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                `${API_BASE_URL}/approvals`,
                { postId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Post submitted for approval!");
            setPostId("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to submit post for approval."
            );
        }
    };

    return (
        <div>
            <h2>Submit Post For Approval</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Select Draft Post:</label>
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

                <button type="submit" disabled={!postId}>
                    Submit For Approval
                </button>
            </form>
        </div>
    );
}

export default SubmitForApproval;
