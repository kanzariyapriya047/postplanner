
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ViewChannelDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [channel, setChannel] = useState(null);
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

                setChannel(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load channel details."
                );
            }
        };

        fetchChannel();
    }, [id]);

    if (error) {
        return <p>{error}</p>;
    }

    if (!channel) {
        return <p>Loading channel details...</p>;
    }

    return (
        <div>
            <h2>Channel Details</h2>

            <p><strong>Channel Name:</strong> {channel.channelName}</p>
            <p><strong>Channel Type:</strong> {channel.channelType}</p>
            <p><strong>Channel URL:</strong> {channel.channelURL}</p>
            <p><strong>Channel Logo:</strong> {channel.channelLogo}</p>
            <p><strong>Description:</strong> {channel.description}</p>
            <p><strong>Status:</strong> {channel.status}</p>

            <button onClick={() => navigate("/admin/channels")}>
                Back to Channels
            </button>
        </div>
    );
}

export default ViewChannelDetails;
