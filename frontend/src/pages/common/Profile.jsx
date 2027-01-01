import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { API_BASE_URL } from "../../utils/constants";

const rolePaths = { Admin: "/admin", Creator: "/creator", Manager: "/manager", Client: "/client" };

const Profile = () => {
    const { user, token, logout } = useContext(AuthContext);
    const [profile, setProfile] = useState(user);
    const [imageFailed, setImageFailed] = useState(false);

    useEffect(() => {
        setProfile(user);
        if (!user || !token) return;

        let isCurrent = true;
        const fetchProfile = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (isCurrent) setProfile(response.data.data || response.data);
            } catch (error) {
                if (isCurrent && error.response?.status === 401) logout();
            }
        };

        fetchProfile();
        return () => { isCurrent = false; };
    }, [user, token, logout]);

    if (!profile) {
        return (
            <div className="container">
                <section className="profile-empty card">
                    <span className="profile-eyebrow">ACCOUNT</span>
                    <h1>Sign in to view your profile</h1>
                    <p>Your account details will be available here after you log in.</p>
                    <Link className="profile-action" to="/login">Go to login <span aria-hidden="true">&rarr;</span></Link>
                </section>
            </div>
        );
    }

    const displayName = profile.name || "Workspace member";
    const initials = displayName.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase();
    const profilePath = `${rolePaths[profile.role] || ""}/change-password`;
    const userId = profile._id || profile.id || profile.userId || "Not available";
    const apiOrigin = API_BASE_URL.replace(/\/api\/?$/, "");
    const imageUrl = profile.profileImage
        ? (/^https?:\/\//i.test(profile.profileImage)
            ? profile.profileImage
            : new URL(profile.profileImage.replace(/^\/+/, ""), `${apiOrigin}/`).toString())
        : "";
    const createdDate = profile.createdDate
        ? new Date(profile.createdDate).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
        : "Not available";

    return (
        <main className="profile-page">
            <header className="profile-page-heading">
                <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
                <h1>My profile</h1>
                <p>View your account information and manage your sign-in details.</p>
            </header>

            <section className="profile-card" aria-label="Profile information">
                <div className="profile-hero">
                    {imageUrl && !imageFailed
                        ? <img className="profile-avatar profile-avatar-image" src={imageUrl} alt={`${displayName} profile`} onError={() => setImageFailed(true)} />
                        : <span className="profile-avatar" aria-hidden="true">{initials || "U"}</span>}
                    <div className="profile-identity">
                        <span className="profile-eyebrow">WORKSPACE MEMBER</span>
                        <h2>{displayName}</h2>
                        <p>{profile.email || "Email not provided"}</p>
                    </div>
                    <span className={`profile-status-badge ${profile.status === "Active" ? "is-active" : ""}`}>{profile.status || "Status unavailable"}</span>
                </div>

                <div className="profile-details">
                    <div className="profile-detail-item"><span>User ID</span><strong>{userId}</strong></div>
                    <div className="profile-detail-item"><span>Name</span><strong>{displayName}</strong></div>
                    <div className="profile-detail-item"><span>Email</span><strong>{profile.email || "Not provided"}</strong></div>
                    <div className="profile-detail-item"><span>Mobile number</span><strong>{profile.mobileNumber || "Not provided"}</strong></div>
                    <div className="profile-detail-item"><span>Role</span><strong>{profile.role || "Not assigned"}</strong></div>
                    <div className="profile-detail-item"><span>Status</span><strong>{profile.status || "Not available"}</strong></div>
                    <div className="profile-detail-item"><span>Created date</span><strong>{createdDate}</strong></div>
                    <div className="profile-detail-item"><span>Profile image</span><strong>{profile.profileImage ? "Image added" : "No image added"}</strong></div>
                </div>

                <footer className="profile-card-footer">
                    <div><strong>Keep your account secure</strong><span>Update your password regularly to protect your workspace.</span></div>
                    <Link className="profile-action" to={profilePath}>Change password <span aria-hidden="true">&rarr;</span></Link>
                </footer>
            </section>
        </main>
    );
};

export default Profile;
