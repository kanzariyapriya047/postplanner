
import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <div>
            <header>
                <h2>PostPlanner Admin Panel</h2>

                <nav>
                    <Link to="/admin/dashboard">Dashboard</Link>
                    {" | "}

                    <Link to="/admin/users">Users</Link>
                    {" | "}

                    <Link to="/admin/clients">Clients</Link>
                    {" | "}

                    <Link to="/admin/channels">Channels</Link>
                    {" | "}

                    <Link to="/admin/calendar">Calendar</Link>
                    {" | "}

                    <Link to="/admin/publish">Publishing</Link>
                    {" | "}

                    <Link to="/admin/publish/scheduled">Scheduled</Link>
                    {" | "}

                    <Link to="/admin/publish/published">Published</Link>
                    {" | "}

                    <Link to="/admin/publish/failed">Failed</Link>
                    {" | "}

                    <Link to="/admin/publish/history">History</Link>
                    {" | "}

                    <Link to="/admin/activity-logs">Activity Logs</Link>
                    {" | "}

                    <Link to="/admin/settings">Settings</Link>
                </nav>
            </header>

            <hr />

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;
