
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ApprovePost() {
    const navigate = useNavigate();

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
                        (post) => post.postStatus === "Pending Approval"
                    )
                );
            } catch (error) {
                setError("Unable to load pending posts.");
            }
        };

        fetchPosts();
    }, []);

    const handleApprove = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await axios.post(
                `${API_BASE_URL}/approvals`,
                {
                    postId,
                    status: "Approved"
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Post approved successfully!");
            navigate("/manager/posts/approved");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to approve post."
            );
        }
    };

    return (
        <div>
            <h2>Approve Post</h2>

            {error && <p>{error}</p>}

            <form onSubmit={handleApprove}>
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

                <button type="submit" disabled={!postId}>
                    Approve Post
                </button>
            </form>
        </div>
    );
}

export default ApprovePost;
