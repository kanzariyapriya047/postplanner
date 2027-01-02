
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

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

            <ManagementTableTools
                records={channels}
                searchKeys={["channelName", "channelType", "channelURL"]}
                stats={[
                    { label: "Total Channels", value: channels.length, icon: "share", tone: "blue" },
                    { label: "Active Channels", value: channels.filter((channel) => channel.status === "Active").length, icon: "check", tone: "green" },
                    { label: "Inactive Channels", value: channels.filter((channel) => channel.status !== "Active").length, icon: "alert", tone: "red" },
                    { label: "Channel Types", value: new Set(channels.map((channel) => channel.channelType).filter(Boolean)).size, icon: "grid", tone: "purple" }
                ]}
                filters={[{ key: "status", label: "All Status", options: [{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }] }]}
                sortOptions={[{ value: "name", label: "Sort by: Channel Name", key: "channelName", direction: "asc" }, { value: "type", label: "Sort by: Channel Type", key: "channelType", direction: "asc" }]}
            >{(visibleChannels) => <table className="management-table">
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
                    {visibleChannels.map((channel) => (
                        <tr key={channel._id || channel.id}>
                            <td>{channel.channelName}</td>
                            <td>{channel.channelType}</td>
                            <td>{channel.channelURL}</td>
                            <td><span className={`management-status-badge ${channel.status === "Active" ? "is-active" : "is-inactive"}`}><i aria-hidden="true" />{channel.status || "Unknown"}</span></td>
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
                    {visibleChannels.length === 0 && <tr><td className="management-empty" colSpan="5">No channels match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

        </div>
    );
}

export default ChannelList;
