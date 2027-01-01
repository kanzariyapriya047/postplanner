
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ChannelLogo({ channel }) {
    const [imageFailed, setImageFailed] = useState(false);
    const name = `${channel.channelName || ""} ${channel.channelType || ""}`.toLowerCase();
    const logoUrl = channel.channelLogo
        ? (/^https?:\/\//i.test(channel.channelLogo)
            ? channel.channelLogo
            : `${API_BASE_URL.replace(/\/api\/?$/, "")}/${channel.channelLogo.replace(/^\/+/, "")}`)
        : "";
    const platform = name.includes("instagram") ? "instagram"
        : name.includes("facebook") ? "facebook"
        : name.includes("linkedin") ? "linkedin"
        : name.includes("youtube") ? "youtube"
        : name.includes("twitter") || name.includes("\bx\b") ? "x"
        : "generic";

    if (logoUrl && !imageFailed) {
        return <img className="detail-channel-logo" src={logoUrl} alt={`${channel.channelName || "Channel"} logo`} onError={() => setImageFailed(true)} />;
    }

    return (
        <span className={`detail-channel-logo brand-logo brand-logo-${platform}`} role="img" aria-label={`${channel.channelName || "Channel"} logo`}>
            {platform === "instagram" && <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="brand-logo-dot" cx="17.5" cy="6.8" r="1" /></svg>}
            {platform === "facebook" && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.8-.1-1.6-.2-2.4-.2-2.4 0-4.1 1.5-4.1 4.2v2.3H8.3V13H11v8z" /></svg>}
            {platform === "linkedin" && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.7a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6M3.7 10h3v10h-3zm5 0h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20h-3z" /></svg>}
            {platform === "youtube" && <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><path className="brand-logo-play" d="m10 8.7 5.5 3.3-5.5 3.3z" /></svg>}
            {platform === "x" && <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 3h2.8l-6.1 7 7.2 11h-5.6l-4.4-6.8L6.9 21H4.1l6.5-7.5L3.7 3h5.7l4 6.3zm-1 16h1.6L8.5 4.9H6.8z" /></svg>}
            {platform === "generic" && <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.8 12h16.4M12 3.5c2.1 2.3 3.2 5.1 3.2 8.5s-1.1 6.2-3.2 8.5C9.9 18.2 8.8 15.4 8.8 12s1.1-6.2 3.2-8.5z" /></svg>}
        </span>
    );
}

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
        <section className="detail-page">
            <div className="detail-heading"><span className="detail-eyebrow">PUBLISHING WORKSPACE</span><h1 className="detail-title">Channel details</h1><p>Profile, platform, and connection information.</p></div>
            <div className="detail-card">
                <div className="detail-identity">
<ChannelLogo channel={channel} />
                    <div><h2>{channel.channelName}</h2><p>{channel.channelType || "Channel profile"}</p></div>
                    <span className={`detail-badge ${channel.status === "Active" ? "is-active" : "is-inactive"}`}>{channel.status || "Status unavailable"}</span>
                </div>
                <div className="detail-grid">
                    <div className="detail-item"><span>Channel name</span><strong>{channel.channelName || "Not provided"}</strong></div>
                    <div className="detail-item"><span>Platform</span><strong>{channel.channelType || "Not provided"}</strong></div>
                    <div className="detail-item detail-item-wide"><span>Channel URL</span><strong>{channel.channelURL ? <a href={channel.channelURL} target="_blank" rel="noreferrer">{channel.channelURL}</a> : "Not provided"}</strong></div>
                    <div className="detail-item detail-item-wide"><span>Description</span><strong className="detail-copy">{channel.description || "No description has been added."}</strong></div>
                </div>
                <div className="detail-actions"><button onClick={() => navigate("/admin/channels")}>Back to Channels</button></div>
            </div>
        </section>
    );
}

export default ViewChannelDetails;
