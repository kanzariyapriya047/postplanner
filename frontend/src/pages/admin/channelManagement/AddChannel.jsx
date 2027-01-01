
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function AddChannel() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        channelName: "",
        channelType: "",
        channelURL: "",
        channelLogo: "",
        description: "",
        status: "Active"
    });

    const [error, setError] = useState("");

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
                `${API_BASE_URL}/channels`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Channel added successfully!");
            navigate("/admin/channels");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to add channel."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Add New Channel</h1>
            <p className="form-page-intro">Connect a social profile to your publishing workspace.</p>

            {error && <p>{error}</p>}

            <form className="form-card" onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="channelName"
                    placeholder="Channel Name"
                    value={formData.channelName}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="channelType"
                    value={formData.channelType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Channel Type</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="LinkedIn">LinkedIn</option>
                    <option value="YouTube">YouTube</option>
                    <option value="X (Twitter)">X (Twitter)</option>
                </select>

                <br /><br />

                <input
                    type="url"
                    name="channelURL"
                    placeholder="Channel URL"
                    value={formData.channelURL}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="channelLogo"
                    placeholder="Channel Logo URL"
                    value={formData.channelLogo}
                    onChange={handleChange}
                />

                <br /><br />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                />

                <br /><br />

                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <br /><br />

                <button type="submit">Save Channel</button>

                <button
                    type="button"
                    onClick={() => navigate("/admin/channels")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default AddChannel;
