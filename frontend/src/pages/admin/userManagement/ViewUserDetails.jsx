
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";

function ViewUserDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/users/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUser(response.data.data || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load user details."
                );
            }
        };

        fetchUser();
    }, [id]);

    if (error) {
        return <p style={{ color: "red" }}>{error}</p>;
    }

    if (!user) {
        return <p>Loading user details...</p>;
    }

    return (
        <section className="detail-page">
            <div className="detail-heading">
                <span className="detail-eyebrow">TEAM DIRECTORY</span>
                <h1 className="detail-title">User details</h1>
                <p>Account information and workspace access.</p>
            </div>
            <div className="detail-card">
                <div className="detail-identity">
                    <span className="detail-avatar">{user.name?.trim()?.charAt(0)?.toUpperCase() || "U"}</span>
                    <div><h2>{user.name}</h2><p>{user.email}</p></div>
                    <span className={`detail-badge ${user.status === "Active" ? "is-active" : "is-inactive"}`}>{user.status || "Status unavailable"}</span>
                </div>
                <div className="detail-grid">
                    <div className="detail-item"><span>Full name</span><strong>{user.name || "Not provided"}</strong></div>
                    <div className="detail-item"><span>Email address</span><strong>{user.email || "Not provided"}</strong></div>
                    <div className="detail-item"><span>Mobile number</span><strong>{user.mobileNumber || "Not provided"}</strong></div>
                    <div className="detail-item"><span>Workspace role</span><strong>{user.role || "Not assigned"}</strong></div>
                </div>
                <div className="detail-actions"><button onClick={() => navigate("/admin/users")}>Back to User List</button></div>
            </div>
        </section>
    );
}

export default ViewUserDetails;
