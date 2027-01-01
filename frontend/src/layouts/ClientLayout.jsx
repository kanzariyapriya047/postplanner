import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceNavigation from "../components/common/WorkspaceNavigation";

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
    return (
        <div>
            <header className="role-brand-header"><BrandLogo /><span>Client workspace</span></header>
            <WorkspaceNavigation items={navigation} label="Client" />
            <main><Outlet /></main>
        </div>
    );
}

export default ClientLayout;
