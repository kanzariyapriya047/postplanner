import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./TableStyles.css";
import "./WorkspaceSidebar.css";

function WorkspaceSidebar({ items, label, profileTo }) {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const displayName = user?.name || user?.email || "Workspace account";
    const initial = displayName.trim().charAt(0).toUpperCase() || "U";

    return (
        <aside className="workspace-sidebar" aria-label={`${label} workspace sidebar`}>
            <div className="workspace-sidebar-heading">
                <span className="workspace-sidebar-heading-mark">{label.slice(0, 1)}</span>
                <div><span>WORKSPACE</span><strong>{label} menu</strong></div>
            </div>
            <nav className="workspace-sidebar-nav" aria-label={`${label} pages`}>
                {items.map((item) => (
                    <NavLink
                        className={({ isActive }) => `workspace-sidebar-link${isActive ? " is-active" : ""}`}
                        end={item.end ?? true}
                        key={item.to}
                        to={item.to}
                    >
                        <span className="workspace-sidebar-icon" aria-hidden="true">{item.icon || item.label.slice(0, 1)}</span>
                        <span>{item.label}</span>
                        <span className="workspace-sidebar-arrow" aria-hidden="true">&rarr;</span>
                    </NavLink>
                ))}
            </nav>
            <div className="workspace-sidebar-account">
                <div className="workspace-account-user"><span className="workspace-account-avatar">{initial}</span><div><strong>{displayName}</strong><small>{user?.role || label}</small></div></div>
                <div className="workspace-account-actions">
                    <NavLink className={({ isActive }) => `workspace-account-link${isActive ? " is-active" : ""}`} to={profileTo}>My profile</NavLink>
                    <button className="workspace-account-logout" type="button" onClick={handleLogout}>Log out</button>
                </div>
            </div>
            <div className="workspace-sidebar-foot"><span className="workspace-sidebar-status" /> Your workspace is ready</div>
        </aside>
    );
}

export default WorkspaceSidebar;
