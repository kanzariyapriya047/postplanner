import { Outlet } from "react-router-dom";
import BrandLogo from "../components/common/BrandLogo";
import WorkspaceSidebar from "../components/common/WorkspaceSidebar";

const navigation = [
    { label: "Dashboard", to: "/creator/dashboard" },
    { label: "My posts", to: "/creator/posts" },
    { label: "Create post", to: "/creator/posts/create" },
    { label: "Drafts", to: "/creator/posts/drafts" },
    { label: "Upload media", to: "/creator/media/upload" },
    { label: "Media library", to: "/creator/media" },
    { label: "Submit for approval", to: "/creator/approvals/submit" },
    { label: "Post status", to: "/creator/approvals/status" },
    { label: "Feedback", to: "/creator/approvals/feedback" },
    { label: "Calendar", to: "/creator/calendar" },
];

function CreatorLayout() {
    return (
        <div>
            <header className="role-brand-header"><BrandLogo /><span>Creator workspace</span></header>
            <div className="workspace-shell">
                <WorkspaceSidebar items={navigation} label="Creator" profileTo="/creator/profile" />
                <div className="workspace-content"><main><Outlet /></main></div>
            </div>
        </div>
    );
}

export default CreatorLayout;
