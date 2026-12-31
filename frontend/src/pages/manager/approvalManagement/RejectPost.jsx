
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function RejectPost() {
    const [posts, setPosts] = useState([]);
    const [postId, setPostId] = useState("");
    const [reason, setReason] = useState("");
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

    const handleReject = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                `${API_BASE_URL}/approvals`,
                {
                    postId,
                    status: "Rejected",
                    comment: reason
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Post rejected successfully!");
            setPostId("");
            setReason("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to reject post."
            );
        }
    };

    return (
        <div>
            <h2>Reject Post</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleReject}>
                <label>Select Pending Post:</label>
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

                <label>Rejection Reason:</label>
                <br /><br />

                <textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Enter rejection reason"
                    required
                />

                <br /><br />

                <button type="submit" disabled={!postId}>
                    Reject Post
                </button>
            </form>
        </div>
    );
}

export default RejectPost;
