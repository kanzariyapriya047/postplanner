import DashboardOverview from "../../components/common/DashboardOverview";

function AdminDashboard() {
    return (
        <DashboardOverview
            role="ADMIN"
            title="Keep your workspace running smoothly."
            description="Manage your team, connected channels, and publishing operations from one place."
            primaryAction={{ label: "Manage users", to: "/admin/users" }}
            sections={[
                { icon: "U", title: "User management", description: "Manage accounts, roles, and access across your workspace.", to: "/admin/users" },
                { icon: "C", title: "Client management", description: "Keep client profiles and team assignments organized.", to: "/admin/clients" },
                { icon: "#", title: "Channel management", description: "Review the social channels available to your team.", to: "/admin/channels" },
                { icon: "P", title: "Publishing overview", description: "Review scheduled, published, and failed posts.", to: "/admin/publishing" },
            ]}
        />
    );
}

export default AdminDashboard;
