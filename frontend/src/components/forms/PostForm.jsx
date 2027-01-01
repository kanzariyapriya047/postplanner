import { useState } from "react";

const PostForm = ({
    initialData = {},
    channels = [],
    media = [],
    onSubmit,
    submitText = "Save Post"
}) => {
    const [formData, setFormData] = useState({
        postTitle: initialData.postTitle || "",
        caption: initialData.caption || "",
        mediaId: initialData.mediaId?._id || initialData.mediaId || "",
        channelId: initialData.channelId?._id || initialData.channelId || "",
        postCategory: initialData.postCategory || "",
        postStatus: initialData.postStatus || "Draft"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Post Title</label>
                <input
                    type="text"
                    name="postTitle"
                    value={formData.postTitle}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Caption</label>
                <textarea
                    name="caption"
                    value={formData.caption}
                    onChange={handleChange}
                    rows="4"
                    required
                />
            </div>

            <div className="form-group">
                <label>Media</label>
                <select
                    name="mediaId"
                    value={formData.mediaId}
                    onChange={handleChange}
                >
                    <option value="">Select Media</option>

                    {media.map((item) => (
                        <option key={item._id} value={item._id}>
                            {item.fileName}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Channel</label>
                <select
                    name="channelId"
                    value={formData.channelId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Channel</option>

                    {channels.map((channel) => (
                        <option key={channel._id} value={channel._id}>
                            {channel.channelName}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Post Category</label>
                <input
                    type="text"
                    name="postCategory"
                    value={formData.postCategory}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Post Status</label>
                <select
                    name="postStatus"
                    value={formData.postStatus}
                    onChange={handleChange}
                >
                    <option value="Draft">Draft</option>
                    <option value="Pending Approval">Pending Approval</option>
                </select>
            </div>

            <button type="submit">
                {submitText}
            </button>
        </form>
    );
};

export default PostForm;