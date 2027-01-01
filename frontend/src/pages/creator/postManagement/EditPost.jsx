
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        postTitle: "",
        caption: "",
        channelId: "",
        postCategory: "",
        postStatus: "Draft"
    });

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

                const post = response.data.data || response.data;

                setFormData({
                    postTitle: post.postTitle || "",
                    caption: post.caption || "",
                    channelId: post.channelId?._id || post.channelId || "",
                    postCategory: post.postCategory || "",
                    postStatus: post.postStatus || "Draft"
                });
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load post."
                );
            }
        };

        fetchPost();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            await axios.put(
                `${API_BASE_URL}/posts/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Post updated successfully!");
            navigate("/creator/posts");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to update post."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Edit Post</h1>
            <p className="form-page-intro">Refine the content and settings for this post.</p>

            {error && <p>{error}</p>}

            <form className="form-card" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="postTitle"
                    placeholder="Post Title"
                    value={formData.postTitle}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="caption"
                    placeholder="Caption"
                    value={formData.caption}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="channelId"
                    placeholder="Channel ID"
                    value={formData.channelId}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="postCategory"
                    placeholder="Post Category"
                    value={formData.postCategory}
                    onChange={handleChange}
                />

                <br /><br />

                <select
                    name="postStatus"
                    value={formData.postStatus}
                    onChange={handleChange}
                >
                    <option value="Draft">Draft</option>
                    <option value="Pending Approval">Pending Approval</option>
                </select>

                <br /><br />

                <button type="submit">Update Post</button>

                <button
                    type="button"
                    onClick={() => navigate("/creator/posts")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default EditPost;
