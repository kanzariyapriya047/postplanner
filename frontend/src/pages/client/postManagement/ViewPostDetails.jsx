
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
        <section className="detail-page">
            <div className="detail-heading"><span className="detail-eyebrow">CONTENT REVIEW</span><h1 className="detail-title">Post details</h1><p>Review the post content and publishing information.</p></div>
            {error && <p className="detail-error" role="alert">{error}</p>}
            {post && <div className="detail-card">
                <div className="detail-identity"><span className="detail-avatar detail-post-avatar">P</span><div><h2>{post.postTitle || "Untitled post"}</h2><p>{post.channelId?.channelName || "Channel not assigned"}</p></div><span className="detail-badge">{post.postStatus || "Status unavailable"}</span></div>
                <div className="detail-grid">
                    <div className="detail-item"><span>Post title</span><strong>{post.postTitle || "Untitled post"}</strong></div>
                    <div className="detail-item"><span>Channel</span><strong>{post.channelId?.channelName || "Not available"}</strong></div>
                    <div className="detail-item"><span>Category</span><strong>{post.postCategory || "Uncategorized"}</strong></div>
                    <div className="detail-item"><span>Publishing status</span><strong>{post.postStatus || "Not available"}</strong></div>
                    <div className="detail-item detail-item-wide"><span>Caption</span><strong className="detail-copy">{post.caption || "No caption has been added."}</strong></div>
                </div>
                <div className="detail-actions"><Link className="detail-back-link" to="/client/posts">Back to My Posts</Link></div>
            </div>}
        </section>
    );
}

export default ViewPostDetails;
