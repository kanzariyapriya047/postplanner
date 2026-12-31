
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";

function ViewPostDetails() {
    const { id } = useParams();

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
                setError("Unable to load post details.");
            }
        };

        fetchPost();
    }, [id]);

    return (
        <div>
            <h2>View Post Details</h2>

            {error && <p>{error}</p>}

            {post && (
                <div>
                    <p><strong>Post Title:</strong> {post.postTitle}</p>
                    <p><strong>Caption:</strong> {post.caption}</p>
                    <p><strong>Category:</strong> {post.postCategory}</p>
                    <p><strong>Status:</strong> {post.postStatus}</p>
                    <p>
                        <strong>Channel:</strong>{" "}
                        {post.channelId?.channelName || "Not available"}
                    </p>

                    <Link to="/client/posts">Back to My Posts</Link>
                </div>
            )}
        </div>
    );
}

export default ViewPostDetails;
