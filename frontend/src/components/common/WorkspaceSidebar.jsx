import { NavLink } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import UiIcon from "./UiIcon";
import "./WorkspaceSidebar.css";

function WorkspaceSidebar({ items, label, basePath }) {
    const links = [...items, { label: "Profile", to: basePath + "/profile", icon: "profile" }];
    return <aside className="workspace-sidebar" aria-label={label + " workspace sidebar"}>
        <div className="workspace-sidebar-brand"><BrandLogo variant="sidebar" /></div>
        <div className="workspace-sidebar-heading"><span className="workspace-sidebar-heading-mark"><UiIcon name="dashboard" size={16} /></span><div><span>WORKSPACE</span><strong>{label} menu</strong></div></div>
        <nav className="workspace-sidebar-nav" aria-label={label + " pages"}>
            {links.map((item) => <NavLink className={({ isActive }) => "workspace-sidebar-link" + (isActive ? " is-active" : "")} end={item.end ?? true} key={item.to} to={item.to}>
                <span className="workspace-sidebar-icon" aria-hidden="true"><UiIcon name={item.icon || item.label} size={15} /></span><span>{item.label}</span><span className="workspace-sidebar-arrow" aria-hidden="true">&rsaquo;</span>
            </NavLink>)}
        </nav>
        <div className="workspace-sidebar-foot"><span className="workspace-sidebar-status" /> Your workspace is ready</div>
    </aside>;
}
export default WorkspaceSidebar;