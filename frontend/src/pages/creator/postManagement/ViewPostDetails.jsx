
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
        <section className="detail-page">
            <div className="detail-heading"><span className="detail-eyebrow">CONTENT REVIEW</span><h1 className="detail-title">Post details</h1><p>Review the post content and publishing information.</p></div>
            
            <div className="detail-card">
                <div className="detail-identity"><span className="detail-avatar detail-post-avatar">P</span><div><h2>{post.postTitle || "Untitled post"}</h2><p>{post.channelId?.channelName || "Channel not assigned"}</p></div><span className="detail-badge">{post.postStatus || "Status unavailable"}</span></div>
                <div className="detail-grid">
                    <div className="detail-item"><span>Post title</span><strong>{post.postTitle || "Untitled post"}</strong></div>
                    <div className="detail-item"><span>Channel</span><strong>{post.channelId?.channelName || "Not available"}</strong></div>
                    <div className="detail-item"><span>Category</span><strong>{post.postCategory || "Uncategorized"}</strong></div>
                    <div className="detail-item"><span>Publishing status</span><strong>{post.postStatus || "Not available"}</strong></div>
                    <div className="detail-item detail-item-wide"><span>Caption</span><strong className="detail-copy">{post.caption || "No caption has been added."}</strong></div>
                </div>
                <div className="detail-actions"><button onClick={() => navigate("/creator/posts")}>Back to My Posts</button></div>
            </div>
        </section>
    );
}

export default ViewPostDetails;
