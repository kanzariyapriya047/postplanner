
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function CreatePost() {
    const navigate = useNavigate();

    const [channels, setChannels] = useState([]);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        postTitle: "",
        caption: "",
        mediaId: "",
        channelId: "",
        postCategory: "",
        postStatus: "Draft"
    });

    useEffect(() => {
        const fetchChannels = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/channels`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setChannels(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load channels.");
            }
        };

        fetchChannels();
    }, []);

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

            await axios.post(
                `${API_BASE_URL}/posts`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Post created successfully!");
            navigate("/creator/posts");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to create post."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Create New Post</h1>
            <p className="form-page-intro">Shape your next post and choose where it will be published.</p>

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
                    placeholder="Write Post Caption"
                    value={formData.caption}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="channelId"
                    value={formData.channelId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Channel</option>

                    {channels.map((channel) => (
                        <option
                            key={channel._id}
                            value={channel._id}
                        >
                            {channel.channelName}
                        </option>
                    ))}
                </select>

                <br /><br />

                <input
                    type="text"
                    name="mediaId"
                    placeholder="Media ID (optional)"
                    value={formData.mediaId}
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

                <button type="submit">Create Post</button>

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

export default CreatePost;
