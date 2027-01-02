import WorkspaceLayout from "../components/common/WorkspaceLayout";

const navigation = [
    { label: "Dashboard", to: "/manager/dashboard" },
    { label: "Pending posts", to: "/manager/posts" },
    { label: "Approved", to: "/manager/posts/approved" },
    { label: "Rejected", to: "/manager/posts/rejected" },
    { label: "Approve post", to: "/manager/approvals/approve" },
    { label: "Reject post", to: "/manager/approvals/reject" },
    { label: "Request changes", to: "/manager/approvals/request-changes" },
    { label: "Publishing", to: "/manager/publishing" },
    { label: "Scheduled", to: "/manager/publishing/scheduled" },
    { label: "Published", to: "/manager/publishing/published" },
    { label: "Failed", to: "/manager/publishing/failed" },
    { label: "History", to: "/manager/publishing/history" },
    { label: "Calendar", to: "/manager/calendar" },
    { label: "Assignments", to: "/manager/assignments" },
    { label: "Team", to: "/manager/team" },
];

function ManagerLayout() {
    return <WorkspaceLayout label="Manager" basePath="/manager" items={navigation} />;
}

export default ManagerLayout;
