
function AdminDashboard() {
    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>

            <p>Welcome to PostPlanner Admin Panel.</p>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>Total Users</h3>
                    <p>Manage all registered users.</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Clients</h3>
                    <p>Manage all clients.</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Channels</h3>
                    <p>Manage social media channels.</p>
                </div>

                <div className="dashboard-card">
                    <h3>Total Posts</h3>
                    <p>Monitor all posts.</p>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;
