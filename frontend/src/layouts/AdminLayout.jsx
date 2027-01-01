import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceNavigation from "../components/common/WorkspaceNavigation";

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
            <header className="role-brand-header"><BrandLogo /><span>Admin workspace</span></header>
            <WorkspaceNavigation items={navigation} label="Admin" />
            <main><Outlet /></main>
        </div>
    );
}

export default AdminLayout;
