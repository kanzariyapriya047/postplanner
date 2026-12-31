import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Sidebar = () => {
    const { user } = useContext(AuthContext);

    if (!user) {
        return null;
    }

    const menuItems = {
        Admin: [
            { name: "Dashboard", path: "/admin/dashboard" },
            { name: "Users", path: "/admin/users" },
            { name: "Clients", path: "/admin/clients" },
            { name: "Channels", path: "/admin/channels" },
            { name: "Calendar", path: "/admin/calendar" },
            { name: "Publishing", path: "/admin/publishing" },
            { name: "Activity Logs", path: "/admin/activity-logs" },
            { name: "Settings", path: "/admin/settings" }
        ],

        Creator: [
            { name: "Dashboard", path: "/creator/dashboard" },
            { name: "My Posts", path: "/creator/posts" },
            { name: "Create Post", path: "/creator/posts/create" },
            { name: "Drafts", path: "/creator/posts/drafts" },
            { name: "Upload Media", path: "/creator/media/upload" },
            { name: "Media Library", path: "/creator/media" },
            { name: "Approval Status", path: "/creator/approvals/status" },
            { name: "Calendar", path: "/creator/calendar" }
        ],

        Manager: [
            { name: "Dashboard", path: "/manager/dashboard" },
            { name: "Pending Posts", path: "/manager/posts" },
            { name: "Approved Posts", path: "/manager/posts/approved" },
            { name: "Rejected Posts", path: "/manager/posts/rejected" },
            { name: "Publishing", path: "/manager/publishing" },
            { name: "Assignments", path: "/manager/assignments" },
            { name: "Team Activities", path: "/manager/team" },
            { name: "Calendar", path: "/manager/calendar" }
        ],

        Client: [
            { name: "Dashboard", path: "/client/dashboard" },
            { name: "My Posts", path: "/client/posts" },
            { name: "Review Posts", path: "/client/review" },
            { name: "Request Changes", path: "/client/review/request-changes" },
            { name: "Approval History", path: "/client/review/history" },
            { name: "Give Feedback", path: "/client/feedback" },
            { name: "Calendar", path: "/client/calendar" }
        ]
    };

    const items = menuItems[user.role] || [];

    return (
        <aside className="app-sidebar">
            <h3>{user.role} Menu</h3>

            <ul>
                {items.map((item, index) => (
                    <li key={index}>
                        <Link to={item.path}>
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </aside>
    );
};

export default Sidebar;