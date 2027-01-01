import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceSidebar from "../components/common/WorkspaceSidebar";
import WorkspaceProfileMenu from "../components/common/WorkspaceProfileMenu";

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
    return (
        <div>
            <header className="role-brand-header"><BrandLogo /><span>Manager workspace</span><WorkspaceProfileMenu /></header>
            <div className="workspace-shell">
                <WorkspaceSidebar items={navigation} label="Manager" />
                <div className="workspace-content"><main><Outlet /></main></div>
            </div>
        </div>
    );
}

export default ManagerLayout;
