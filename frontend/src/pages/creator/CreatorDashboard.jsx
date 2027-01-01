import DashboardOverview from "../../components/common/DashboardOverview";

function CreatorDashboard() {
    return (
        <DashboardOverview
            role="CREATOR"
            title="Make your next idea happen."
            description="Create content, keep your assets organized, and move each post through review with your team."
            primaryAction={{ label: "Create a post", to: "/creator/posts/create" }}
            sections={[
                { icon: "+", title: "Post management", description: "Create, edit, and organize your social media posts.", to: "/creator/posts" },
                { icon: "M", title: "Media library", description: "Find and manage the images and videos for your content.", to: "/creator/media" },
                { icon: "R", title: "Approval status", description: "Check feedback and see where your submissions stand.", to: "/creator/approvals/status" },
                { icon: "C", title: "Content calendar", description: "See your scheduled posts in a calendar view.", to: "/creator/calendar" },
            ]}
        />
    );
}

export default CreatorDashboard;
