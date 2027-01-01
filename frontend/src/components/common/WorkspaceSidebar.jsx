import { NavLink } from "react-router-dom";
import "./TableStyles.css";
import "./WorkspaceSidebar.css";

function WorkspaceSidebar({ items, label }) {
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
            <div className="workspace-sidebar-foot"><span className="workspace-sidebar-status" /> Your workspace is ready</div>
        </aside>
    );
}

export default WorkspaceSidebar;
