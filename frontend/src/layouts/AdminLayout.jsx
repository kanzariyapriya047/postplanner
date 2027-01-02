import WorkspaceLayout from "../components/common/WorkspaceLayout";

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
    return <WorkspaceLayout label="Admin" basePath="/admin" items={navigation} />;
}

export default AdminLayout;
