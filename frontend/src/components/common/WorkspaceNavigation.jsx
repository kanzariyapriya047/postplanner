import { NavLink } from "react-router-dom";
import "./WorkspaceNavigation.css";

function WorkspaceNavigation({ items, label }) {
    return (
        <nav className="workspace-navigation" aria-label={`${label} navigation`}>
            <div className="workspace-navigation-inner">
                {items.map((item) => (
                    <NavLink
                        className={({ isActive }) => `workspace-nav-link${isActive ? " is-active" : ""}`}
                        end={item.end ?? true}
                        key={item.to}
                        to={item.to}
                    >
                        {item.label}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}

export default WorkspaceNavigation;
