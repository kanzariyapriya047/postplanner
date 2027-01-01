import { useState } from "react";

const ChannelForm = ({
    initialData = {},
    onSubmit,
    submitText = "Save Channel"
}) => {
    const [formData, setFormData] = useState({
        channelName: initialData.channelName || "",
        channelType: initialData.channelType || "Social Media",
        channelURL: initialData.channelURL || "",
        channelLogo: initialData.channelLogo || "",
        description: initialData.description || "",
        status: initialData.status || "Active"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Channel Name</label>
                <input
                    type="text"
                    name="channelName"
                    value={formData.channelName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Channel Type</label>
                <select
                    name="channelType"
                    value={formData.channelType}
                    onChange={handleChange}
                >
                    <option value="Social Media">Social Media</option>
                    <option value="Video Platform">Video Platform</option>
                    <option value="Professional Network">Professional Network</option>
                </select>
            </div>

            <div className="form-group">
                <label>Channel URL</label>
                <input
                    type="url"
                    name="channelURL"
                    value={formData.channelURL}
                    onChange={handleChange}
                    placeholder="https://example.com"
                />
            </div>

            <div className="form-group">
                <label>Channel Logo URL</label>
                <input
                    type="text"
                    name="channelLogo"
                    value={formData.channelLogo}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            <button type="submit">
                {submitText}
            </button>
        </form>
    );
};

export default ChannelForm;