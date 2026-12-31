
import { Link, Outlet } from "react-router-dom";

function CreatorLayout() {
    return (
        <div>
            <h2>PostPlanner - Creator Panel</h2>

            <nav>
                <Link to="/creator/dashboard">Dashboard</Link>
                {" | "}
                <Link to="/creator/posts">My Posts</Link>
                {" | "}
                <Link to="/creator/posts/create">Create Post</Link>
                {" | "}
                <Link to="/creator/posts/drafts">Drafts</Link>
                {" | "}
                <Link to="/creator/media/upload">Upload Media</Link>
                {" | "}
                <Link to="/creator/media">Media Library</Link>
                {" | "}
                <Link to="/creator/approvals/submit">Submit For Approval</Link>
                {" | "}
                <Link to="/creator/approvals/status">Post Status</Link>
                {" | "}
                <Link to="/creator/approvals/feedback">View Feedback</Link>
                {" | "}
                <Link to="/creator/calendar">Post Calendar</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
}

export default CreatorLayout;
