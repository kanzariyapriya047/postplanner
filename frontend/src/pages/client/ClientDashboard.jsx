import DashboardOverview from "../../components/common/DashboardOverview";

function ClientDashboard() {
    return (
        <DashboardOverview
            role="CLIENT"
            title="Your content, clear and in view."
            description="See the posts assigned to you, share feedback with your team, and follow what is coming next."
            primaryAction={{ label: "Review posts", to: "/client/review" }}
            sections={[
                { icon: "P", title: "Assigned posts", description: "View the content your team has prepared for you.", to: "/client/posts" },
                { icon: "R", title: "Review posts", description: "Review content and share your approval or requested changes.", to: "/client/review" },
                { icon: "F", title: "Feedback", description: "Give your team clear feedback on the content.", to: "/client/feedback" },
                { icon: "C", title: "Post calendar", description: "See scheduled content and upcoming publishing dates.", to: "/client/calendar" },
            ]}
        />
    );
}

export default ClientDashboard;
