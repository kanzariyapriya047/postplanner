import { Outlet } from "react-router-dom";
import WorkspaceSidebar from "./WorkspaceSidebar";
import WorkspaceProfileMenu from "./WorkspaceProfileMenu";
import UiIcon from "./UiIcon";
import "./WorkspaceLayout.css";

function WorkspaceLayout({ label, basePath, items }) {
    return <div className="workspace-app">
        <WorkspaceSidebar items={items} label={label} basePath={basePath} />
        <div className="workspace-main">
            <header className="workspace-topbar"><span className="workspace-topbar-title"><UiIcon name="dashboard" size={16} />{label} Workspace</span><WorkspaceProfileMenu /></header>
            <div className="workspace-content"><main><Outlet /></main></div>
        </div>
    </div>;
}
export default WorkspaceLayout;