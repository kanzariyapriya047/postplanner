import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceSidebar from "../components/common/WorkspaceSidebar";
import WorkspaceProfileMenu from "../components/common/WorkspaceProfileMenu";

const navigation = [
    { label: "Dashboard", to: "/admin/dashboard" },
    { label: "Users", to: "/admin/users" },
    { label: "Clients", to: "/admin/clients" },
    { label: "Channels", to: "/admin/channels" },
    { label: "Calendar", to: "/admin/calendar" },
    { label: "Publishing", to: "/admin/publishing" },
    { label: "Scheduled", to: "/admin/publishing/scheduled" },
    { label: "Published", to: "/admin/publishing/published" },
    { label: "Failed", to: "/admin/publishing/failed" },
    { label: "History", to: "/admin/publishing/history" },
    { label: "Activity", to: "/admin/activity-logs" },
    { label: "Settings", to: "/admin/settings" },
];

function AdminLayout() {
    return (
        <div>
            <header className="role-brand-header"><BrandLogo /><span>Admin workspace</span><WorkspaceProfileMenu /></header>
            <div className="workspace-shell">
                <WorkspaceSidebar items={navigation} label="Admin" />
                <div className="workspace-content"><main><Outlet /></main></div>
            </div>
        </div>
    );
}

export default AdminLayout;
