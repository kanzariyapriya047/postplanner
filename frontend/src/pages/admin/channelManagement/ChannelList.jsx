
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ChannelList() {
    const [channels, setChannels] = useState([]);
    const [error, setError] = useState("");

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
                setError(
                    error.response?.data?.message ||
                    "Unable to load channels."
                );
            }
        };

        fetchChannels();
    }, []);

    return (
        <div>
            <h2>Channel Management</h2>

            <Link to="/admin/channels/add">
                <button>Add New Channel</button>
            </Link>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Channel Name</th>
                        <th>Channel Type</th>
                        <th>Channel URL</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {channels.map((channel) => (
                        <tr key={channel._id || channel.id}>
                            <td>{channel.channelName}</td>
                            <td>{channel.channelType}</td>
                            <td>{channel.channelURL}</td>
                            <td>{channel.status}</td>
                            <td>
                                <Link to={`/admin/channels/view/${channel._id || channel.id}`}>
                                    View
                                </Link>
                                {" | "}
                                <Link to={`/admin/channels/edit/${channel._id || channel.id}`}>
                                    Edit
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {channels.length === 0 && !error && (
                <p>No channels found.</p>
            )}
        </div>
    );
}

export default ChannelList;
