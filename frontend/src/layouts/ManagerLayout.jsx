
import { Link, Outlet } from "react-router-dom";

function ManagerLayout() {
    return (
        <div>
            <h2>PostPlanner - Manager Panel</h2>

            <nav>
                <ul>
                    <li><Link to="/manager/dashboard">Dashboard</Link></li>

                    <li><Link to="/manager/posts">Pending Posts</Link></li>
                    <li><Link to="/manager/posts/approved">Approved Posts</Link></li>
                    <li><Link to="/manager/posts/rejected">Rejected Posts</Link></li>

                    <li><Link to="/manager/approvals/approve">Approve Post</Link></li>
                    <li><Link to="/manager/approvals/reject">Reject Post</Link></li>
                    <li><Link to="/manager/approvals/request-changes">Request Changes</Link></li>

                    <li><Link to="/manager/publishing">Publishing Management</Link></li>
                    <li><Link to="/manager/publishing/scheduled">Scheduled Posts</Link></li>
                    <li><Link to="/manager/publishing/published">Published Posts</Link></li>
                    <li><Link to="/manager/publishing/failed">Failed Posts</Link></li>
                    <li><Link to="/manager/publishing/history">Publishing History</Link></li>

                    <li><Link to="/manager/calendar">Calendar</Link></li>
                    <li><Link to="/manager/assignments">Manage Assignments</Link></li>
                    <li><Link to="/manager/team">Team Activities</Link></li>
                </ul>
            </nav>

            <hr />

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default ManagerLayout;
