import WorkspaceLayout from "../components/common/WorkspaceLayout";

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
    return <WorkspaceLayout label="Creator" basePath="/creator" items={navigation} />;
}

export default CreatorLayout;
