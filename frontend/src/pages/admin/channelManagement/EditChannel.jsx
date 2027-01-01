
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function EditChannel() {
    const { id } = useParams();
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

    useEffect(() => {
        const fetchChannel = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/channels/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const channel = response.data.data || response.data;

                setFormData({
                    channelName: channel.channelName || "",
                    channelType: channel.channelType || "",
                    channelURL: channel.channelURL || "",
                    channelLogo: channel.channelLogo || "",
                    description: channel.description || "",
                    status: channel.status || "Active"
                });
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load channel."
                );
            }
        };

        fetchChannel();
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
                `${API_BASE_URL}/channels/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Channel updated successfully!");
            navigate("/admin/channels");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to update channel."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Edit Channel</h1>
            <p className="form-page-intro">Update channel details and availability.</p>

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

                <button type="submit">Update Channel</button>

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

export default EditChannel;
