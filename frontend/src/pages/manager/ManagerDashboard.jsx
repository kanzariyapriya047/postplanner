import DashboardOverview from "../../components/common/DashboardOverview";

function ManagerDashboard() {
    return (
        <DashboardOverview
            role="MANAGER"
            title="Keep good work moving forward."
            description="Review incoming content, support your team, and keep publishing work on schedule."
            primaryAction={{ label: "Review pending posts", to: "/manager/posts" }}
            sections={[
                { icon: "R", title: "Post review", description: "Review submitted work and manage approval decisions.", to: "/manager/posts" },
                { icon: "A", title: "Assignments", description: "Coordinate work across creators and clients.", to: "/manager/assignments" },
                { icon: "T", title: "Team activities", description: "Keep up with team activity and collaboration.", to: "/manager/team" },
                { icon: "P", title: "Publishing management", description: "Review publishing status and scheduled content.", to: "/manager/publishing" },
            ]}
        />
    );
}

export default ManagerDashboard;
