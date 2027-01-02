import WorkspaceLayout from "../components/common/WorkspaceLayout";

const navigation = [
    { label: "Dashboard", to: "/client/dashboard" },
    { label: "Assigned posts", to: "/client/posts" },
    { label: "Review posts", to: "/client/review" },
    { label: "Request changes", to: "/client/review/request-changes" },
    { label: "Approval history", to: "/client/review/history" },
    { label: "Feedback", to: "/client/feedback" },
    { label: "Calendar", to: "/client/calendar" },
    { label: "Scheduled", to: "/client/calendar/scheduled" },
];

function ClientLayout() {
    return <WorkspaceLayout label="Client" basePath="/client" items={navigation} />;
}

export default ClientLayout;
