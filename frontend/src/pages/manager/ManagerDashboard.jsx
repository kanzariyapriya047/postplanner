import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";
import DashboardOverview from "../../components/common/DashboardOverview";
import ManagementTableTools from "../../components/common/ManagementTableTools";

function ManagerDashboard() {
    const [activities, setActivities] = useState([]);
    const [activityError, setActivityError] = useState("");
    const [isLoadingActivities, setIsLoadingActivities] = useState(true);

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };
                const [activityResult, usersResult] = await Promise.allSettled([
                    axios.get(`${API_BASE_URL}/activity-logs`, { headers }),
                    axios.get(`${API_BASE_URL}/users`, { headers })
                ]);
                if (activityResult.status === "rejected") {
                    throw activityResult.reason;
                }

                const activityData = activityResult.value.data;
                const activityList = Array.isArray(activityData)
                    ? activityData
                    : activityData.data || activityData.activityLogs || activityData.logs || [];
                const userData = usersResult.status === "fulfilled" ? usersResult.value.data : [];
                const users = Array.isArray(userData) ? userData : userData.data || [];
                const usersById = new Map(users.map((user) => [String(user._id || user.id), user]));
                const activitiesWithUsers = activityList.map((activity) => {
                    const activityUser = activity.userId;
                    const user = activityUser && typeof activityUser === "object"
                        ? activityUser
                        : usersById.get(String(activityUser));
                    return { ...activity, displayUserName: user?.name || "Team member" };
                });

                setActivities(activitiesWithUsers
                    .sort((first, second) => new Date(second.activityDate) - new Date(first.activityDate))
                    .slice(0, 5));
            } catch {
                setActivityError("Unable to load recent team activity.");
            } finally {
                setIsLoadingActivities(false);
            }
        };

        fetchActivities();
    }, []);

    return (
        <>
            <DashboardOverview
                role="MANAGER"
                title="Keep good work moving forward."
                description="Review incoming content, support your team, and keep publishing work on schedule."
                primaryAction={{ label: "Review pending posts", to: "/manager/posts" }}
                sections={[
                    { icon: "R", title: "Post review", description: "Review submitted work and manage approval decisions.", to: "/manager/posts" },
                    { icon: "A", title: "Assignments", description: "Coordinate work across creators and clients.", to: "/manager/assignments" },
                    { icon: "T", title: "Team activities", description: "Keep up with team activity and collaboration.", to: "/manager/team" },
                    { icon: "P", title: "Publishing management", description: "Review publishing status and scheduled content.", to: "/manager/publishing" },
                ]}
            />
            <section className="manager-activity-panel" aria-labelledby="manager-activity-title">
                <div className="manager-activity-heading">
                    <div><p className="workspace-dashboard-kicker">TEAM WORKSPACE</p><h2 id="manager-activity-title">Recent team activity</h2></div>
                    <Link to="/manager/team">View all activity <span aria-hidden="true">&rarr;</span></Link>
                </div>
                {isLoadingActivities ? <p className="manager-activity-empty">Loading recent activity...</p>
                    : activityError ? <p className="manager-activity-error" role="alert">{activityError}</p>
                    : activities.length === 0 ? <p className="manager-activity-empty">No team activity to show yet.</p>
                    : <div className="manager-activity-table-wrap">
                        <ManagementTableTools records={activities}>{(visibleRows) => (
<table className="manager-activity-table">
                            <thead><tr><th>User name</th><th>Activity type</th><th>Description</th><th>Activity date</th></tr></thead>
                            <tbody>
                                {visibleRows.map((item) => (
                                    <tr key={item._id}>
                                        <td><span className="manager-activity-user"><span className="manager-activity-avatar">{item.displayUserName?.trim()?.charAt(0)?.toUpperCase() || "T"}</span><strong>{item.displayUserName || "Team member"}</strong></span></td>
                                        <td><span className="manager-activity-type">{item.activityType || "Activity"}</span></td>
                                        <td>{item.description || "No description provided"}</td>
                                        <td>{item.activityDate ? new Date(item.activityDate).toLocaleString() : "Date unavailable"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        
</table>
                        
)}</ManagementTableTools>
                    </div>}
            </section>
        </>
    );
}

export default ManagerDashboard;
