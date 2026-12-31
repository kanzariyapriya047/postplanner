
import { Link, Outlet } from "react-router-dom";

function ClientLayout() {
    return (
        <div>
            <h2>PostPlanner - Client Panel</h2>

            <nav>
                <ul>
                    <li>
                        <Link to="/client/dashboard">Dashboard</Link>
                    </li>

                    <li>
                        <Link to="/client/posts">My Assigned Posts</Link>
                    </li>

                    <li>
                        <Link to="/client/review">Review Posts</Link>
                    </li>

                    <li>
                        <Link to="/client/review/request-changes">
                            Request Changes
                        </Link>
                    </li>

                    <li>
                        <Link to="/client/review/history">
                            Approval History
                        </Link>
                    </li>

                    <li>
                        <Link to="/client/feedback">Give Feedback</Link>
                    </li>

                    <li>
                        <Link to="/client/calendar">Post Calendar</Link>
                    </li>

                    <li>
                        <Link to="/client/calendar/scheduled">
                            Scheduled Posts
                        </Link>
                    </li>
                </ul>
            </nav>

            <hr />

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default ClientLayout;
