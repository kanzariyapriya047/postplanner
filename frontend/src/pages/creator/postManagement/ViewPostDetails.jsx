
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ViewPostDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/posts/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setPost(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load post details."
                );
            }
        };

        fetchPost();
    }, [id]);

    if (error) {
        return <p>{error}</p>;
    }

    if (!post) {
        return <p>Loading post details...</p>;
    }

    return (
        <div>
            <h2>View Post Details</h2>

            <p><strong>Post Title:</strong> {post.postTitle}</p>
            <p><strong>Caption:</strong> {post.caption}</p>
            <p>
                <strong>Channel:</strong>{" "}
                {post.channelId?.channelName || "Not available"}
            </p>
            <p><strong>Category:</strong> {post.postCategory}</p>
            <p><strong>Status:</strong> {post.postStatus}</p>

            <button onClick={() => navigate("/creator/posts")}>
                Back to My Posts
            </button>
        </div>
    );
}

export default ViewPostDetails;
