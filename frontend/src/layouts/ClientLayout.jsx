import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceSidebar from "../components/common/WorkspaceSidebar";
import WorkspaceProfileMenu from "../components/common/WorkspaceProfileMenu";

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
            <header className="role-brand-header"><BrandLogo /><span>Client workspace</span><WorkspaceProfileMenu /></header>
            <div className="workspace-shell">
                <WorkspaceSidebar items={navigation} label="Client" />
                <div className="workspace-content"><main><Outlet /></main></div>
            </div>
        </div>
    );
}

export default ClientLayout;
