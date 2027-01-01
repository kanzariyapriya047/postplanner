import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const rolePaths = { Admin: "/admin", Creator: "/creator", Manager: "/manager", Client: "/client" };

function WorkspaceProfileMenu() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const name = user.name || "Workspace member";
    const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase() || "U";
    const userId = user._id || user.id || user.userId || "Not available";

    return (
        <div className="workspace-header-account">
        <details className="workspace-profile-menu">
            <summary aria-label="Open profile details">
                <span className="workspace-profile-avatar">{initials}</span>
                <span className="workspace-profile-summary"><strong>{name}</strong><small>{user.role || "Member"}</small></span>
                <svg className="workspace-profile-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
            </summary>
            <div className="workspace-profile-popover">
                <div className="workspace-profile-popover-heading"><span className="workspace-profile-avatar">{initials}</span><div><strong>{name}</strong><small>{user.role || "Member"}</small></div></div>
                <dl>
                    <div><dt>Email address</dt><dd>{user.email || "Not provided"}</dd></div>
                    {user.mobileNumber && <div><dt>Mobile number</dt><dd>{user.mobileNumber}</dd></div>}
                    <div><dt>User ID</dt><dd>{userId}</dd></div>
                </dl>
                <Link className="workspace-profile-view-link" to={`${rolePaths[user.role] || ""}/profile`} onClick={(event) => { event.currentTarget.closest("details").open = false; }}>View full profile <span aria-hidden="true">&rarr;</span></Link>
            </div>
        </details>
        <button className="workspace-profile-logout" type="button" onClick={handleLogout}>Log out</button>
        </div>
    );
}

export default WorkspaceProfileMenu;
