import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import UiIcon from "../../components/common/UiIcon";

const rolePaths = { Admin: "/admin", Creator: "/creator", Manager: "/manager", Client: "/client" };
const roleTools = {
    Admin: "users, clients, channels, and publishing",
    Creator: "posts, media, and approval submissions",
    Manager: "reviews, team assignments, and publishing",
    Client: "assigned posts, reviews, feedback, and calendar"
};

function getTokenUserId(token) {
    if (!token) return "";
    try {
        const encodedPayload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(window.atob(encodedPayload));
        return payload.id || payload._id || payload.userId || payload.sub || "";
    } catch {
        return "";
    }
}
function getValidUserId(...values) {
    const value = values.find((candidate) => candidate !== undefined && candidate !== null && String(candidate).trim() !== "");
    if (value === undefined) return "Not available";
    const id = String(value).trim();
    return id.toLowerCase() === "undefined" || id.toLowerCase() === "null" ? "Not available" : id;
}
function Profile() {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const profile = user;
    const [imageFailed, setImageFailed] = useState(false);
    const handleLogout = () => { logout(); navigate("/login"); };

    if (!profile) return <section className="profile-empty card"><span className="profile-eyebrow">ACCOUNT</span><h1>Sign in to view your profile</h1><p>Your account details will be available here after you log in.</p><Link className="profile-action" to="/login">Go to login </Link></section>;

    const displayName = profile.name || "Workspace member";
    const userId = getValidUserId(profile._id, profile.id, profile.userId, getTokenUserId(token));
    const imageUrl = profile.profileImage && (profile.profileImage.startsWith("http://") || profile.profileImage.startsWith("https://")) ? profile.profileImage : "";
    const createdDate = profile.createdDate
        ? new Date(profile.createdDate).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
        : "Not available";
    const rolePath = rolePaths[profile.role] || "";

    return <main className="profile-page">
        <header className="profile-page-heading"><div className="profile-heading-icon"><UiIcon name="user" size={17} /></div><div><span className="profile-eyebrow">ACCOUNT</span><h1>User Profile</h1><p><Link to={rolePath + "/dashboard"}>Dashboard</Link><span aria-hidden="true"> / </span>Profile</p></div></header>
        {location.state?.passwordChanged && <p className="profile-password-confirmation" role="status">Password changed. Use your new password the next time you log in.</p>}
        <div className="profile-layout">
            <aside className="profile-identity-card">
                <div className="profile-portrait">{imageUrl && !imageFailed ? <img src={imageUrl} alt={displayName + " profile"} onError={() => setImageFailed(true)} /> : <img src="/default-avatar.svg" alt={displayName + " profile"} />}</div>
                <h2>{displayName}</h2><div className="profile-user-id"><UiIcon name="user" size={12} /><span>User ID</span><strong>{userId}</strong></div>
                <span className="profile-role-pill">{profile.role || "Workspace member"}</span>
                <span className={"profile-status-pill" + (profile.status === "Active" ? " is-active" : "")}><i />{profile.status || "Status unavailable"}</span>
                <div className="profile-contact-list"><div><span className="profile-contact-icon"><UiIcon name="email" size={14} /></span><span>{profile.email || "Email not provided"}</span></div><div><span className="profile-contact-icon"><UiIcon name="phone" size={14} /></span><span>{profile.mobileNumber || "Mobile number not provided"}</span></div></div>
                <dl className="profile-identity-meta"><div><dt>User ID</dt><dd>{userId}</dd></div><div><dt>Registration date</dt><dd>{createdDate}</dd></div><div><dt>Account status</dt><dd>{profile.status || "Not available"}</dd></div></dl>
            </aside>
            <div className="profile-information">
                <section className="profile-info-panel"><header><span className="profile-panel-icon"><UiIcon name="personal information" size={13} /></span><h2>Personal Information</h2></header><dl className="profile-info-list"><div><dt>Full name</dt><dd>{displayName}</dd></div><div><dt>Email address</dt><dd>{profile.email || "Not provided"}</dd></div><div><dt>Mobile number</dt><dd>{profile.mobileNumber || "Not provided"}</dd></div></dl></section>
                <section className="profile-info-panel"><header><span className="profile-panel-icon"><UiIcon name="account information" size={13} /></span><h2>Account Information</h2></header><dl className="profile-info-list"><div><dt>Role</dt><dd><span className="profile-role-pill">{profile.role || "Not assigned"}</span></dd></div><div><dt>Account status</dt><dd><span className={"profile-status-pill" + (profile.status === "Active" ? " is-active" : "")}><i />{profile.status || "Status unavailable"}</span></dd></div><div><dt>Registration date</dt><dd>{createdDate}</dd></div><div><dt>User ID</dt><dd>{userId}</dd></div></dl></section>
                <section className="profile-info-panel profile-role-panel"><header><span className="profile-panel-icon is-purple"><UiIcon name="workspace access" size={13} /></span><h2>Workspace Access</h2></header><p>Your {profile.role || "workspace"} account can access {roleTools[profile.role] || "the tools assigned to your role"}.</p><div className="profile-actions"><Link className="profile-action" to={rolePath + "/change-password"}>Change password</Link><button className="profile-logout-action" type="button" onClick={handleLogout}><UiIcon name="logout" size={14} />Log out</button></div></section>
            </div>
        </div>
    </main>;
}
export default Profile;
