import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import CreatorLayout from "./layouts/CreatorLayout";
import ManagerLayout from "./layouts/ManagerLayout";
import ClientLayout from "./layouts/ClientLayout";

// Common Pages
import Home from "./pages/common/Home";
import Login from "./pages/common/Login";
import Registration from "./pages/common/Registration";
import Profile from "./pages/common/Profile";
import ChangePassword from "./pages/common/ChangePassword";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserList from "./pages/admin/userManagement/UserList";
import AddUser from "./pages/admin/userManagement/AddUser";
import EditUser from "./pages/admin/userManagement/EditUser";
import ViewUserDetails from "./pages/admin/userManagement/ViewUserDetails";
import ChannelList from "./pages/admin/channelManagement/ChannelList";
import AddChannel from "./pages/admin/channelManagement/AddChannel";
import EditChannel from "./pages/admin/channelManagement/EditChannel";
import ViewChannelDetails from "./pages/admin/channelManagement/ViewChannelDetails";
import AdminPostCalendar from "./pages/admin/calendarManagement/PostCalendar";
import AdminPublishManagement from "./pages/admin/publishManagement/PublishManagement";
import AdminScheduledPosts from "./pages/admin/publishManagement/ScheduledPosts";
import AdminPublishedPosts from "./pages/admin/publishManagement/PublishedPosts";
import AdminFailedPosts from "./pages/admin/publishManagement/FailedPosts";
import AdminPublishingHistory from "./pages/admin/publishManagement/PublishingHistory";
import ManageClients from "./pages/admin/clientManagement/ManageClients";
import ActivityLogs from "./pages/admin/activityLogs/ActivityLogs";
import SystemSettings from "./pages/admin/settings/SystemSettings";

// Creator Pages
import CreatorDashboard from "./pages/creator/CreatorDashboard";
import MyPosts from "./pages/creator/postManagement/MyPosts";
import CreatePost from "./pages/creator/postManagement/CreatePost";
import EditCreatorPost from "./pages/creator/postManagement/EditPost";
import ViewCreatorPostDetails from "./pages/creator/postManagement/ViewPostDetails";
import Drafts from "./pages/creator/postManagement/Drafts";
import UploadMedia from "./pages/creator/mediaManagement/UploadMedia";
import MediaLibrary from "./pages/creator/mediaManagement/MediaLibrary";
import SubmitForApproval from "./pages/creator/approvalManagement/SubmitForApproval";
import PostStatus from "./pages/creator/approvalManagement/PostStatus";
import ViewFeedback from "./pages/creator/approvalManagement/ViewFeedback";
import CreatorPostCalendar from "./pages/creator/calendarManagement/PostCalendar";

// Manager Pages
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import PendingPosts from "./pages/manager/postReview/PendingPosts";
import ViewManagerPostDetails from "./pages/manager/postReview/ViewPostDetails";
import ApprovedPosts from "./pages/manager/postReview/ApprovedPosts";
import RejectedPosts from "./pages/manager/postReview/RejectedPosts";
import ApprovePost from "./pages/manager/approvalManagement/ApprovePost";
import RejectPost from "./pages/manager/approvalManagement/RejectPost";
import RequestManagerChanges from "./pages/manager/approvalManagement/RequestChanges";
import ManagerPublishManagement from "./pages/manager/publishManagement/PublishManagement";
import ManagerScheduledPosts from "./pages/manager/publishManagement/ScheduledPosts";
import ManagerPublishedPosts from "./pages/manager/publishManagement/PublishedPosts";
import ManagerFailedPosts from "./pages/manager/publishManagement/FailedPosts";
import ManagerPublishingHistory from "./pages/manager/publishManagement/PublishingHistory";
import ManagerCalendar from "./pages/manager/calendarManagement/Calendar";
import ManageAssignments from "./pages/manager/assignmentManagement/ManageAssignments";
import TeamActivities from "./pages/manager/teamManagement/TeamActivities";

// Client Pages
import ClientDashboard from "./pages/client/ClientDashboard";
import MyAssignedPosts from "./pages/client/postManagement/MyAssignedPosts";
import ViewClientPostDetails from "./pages/client/postManagement/ViewPostDetails";
import ReviewPosts from "./pages/client/reviewManagement/ReviewPosts";
import RequestClientChanges from "./pages/client/reviewManagement/RequestChanges";
import ApprovalHistory from "./pages/client/reviewManagement/ApprovalHistory";
import GiveFeedback from "./pages/client/feedbackManagement/GiveFeedback";
import ClientPostCalendar from "./pages/client/calendarManagement/PostCalendar";
import ClientScheduledPosts from "./pages/client/calendarManagement/ScheduledPosts";

const roleDashboardPaths = {
    Admin: "/admin/dashboard",
    Manager: "/manager/dashboard",
    Creator: "/creator/dashboard",
    Client: "/client/dashboard",
};

function ProtectedRoute({ children, role }) {
    const { user, token } = useContext(AuthContext);
    if (!user || !token) return <Navigate to="/login" replace />;
    if (user.role !== role) {
        return <Navigate to={roleDashboardPaths[user.role] || "/login"} replace />;
    }
    return children;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Common */}
                <Route path="/" element={<Home />} />
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Registration />} />

                {/* Admin */}
                <Route path="/admin" element={<ProtectedRoute role="Admin"><AdminLayout /></ProtectedRoute>}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="users" element={<UserList />} />
                    <Route path="users/add" element={<AddUser />} />
                    <Route path="users/edit/:id" element={<EditUser />} />
                    <Route path="users/view/:id" element={<ViewUserDetails />} />
                    <Route path="channels" element={<ChannelList />} />
                    <Route path="channels/add" element={<AddChannel />} />
                    <Route path="channels/edit/:id" element={<EditChannel />} />
                    <Route path="channels/view/:id" element={<ViewChannelDetails />} />
                    <Route path="clients" element={<ManageClients />} />
                    <Route path="calendar" element={<AdminPostCalendar />} />
                    <Route path="publishing" element={<AdminPublishManagement />} />
                    <Route path="publishing/scheduled" element={<AdminScheduledPosts />} />
                    <Route path="publishing/published" element={<AdminPublishedPosts />} />
                    <Route path="publishing/failed" element={<AdminFailedPosts />} />
                    <Route path="publishing/history" element={<AdminPublishingHistory />} />
                    <Route path="activity-logs" element={<ActivityLogs />} />
                    <Route path="settings" element={<SystemSettings />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="change-password" element={<ChangePassword />} />
                </Route>

                {/* Creator */}
                <Route path="/creator" element={<ProtectedRoute role="Creator"><CreatorLayout /></ProtectedRoute>}>
                    <Route path="dashboard" element={<CreatorDashboard />} />
                    <Route path="posts" element={<MyPosts />} />
                    <Route path="posts/create" element={<CreatePost />} />
                    <Route path="posts/edit/:id" element={<EditCreatorPost />} />
                    <Route path="posts/view/:id" element={<ViewCreatorPostDetails />} />
                    <Route path="posts/drafts" element={<Drafts />} />
                    <Route path="media/upload" element={<UploadMedia />} />
                    <Route path="media" element={<MediaLibrary />} />
                    <Route path="approvals/submit" element={<SubmitForApproval />} />
                    <Route path="approvals/status" element={<PostStatus />} />
                    <Route path="approvals/feedback" element={<ViewFeedback />} />
                    <Route path="calendar" element={<CreatorPostCalendar />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="change-password" element={<ChangePassword />} />
                </Route>

                {/* Manager */}
                <Route path="/manager" element={<ProtectedRoute role="Manager"><ManagerLayout /></ProtectedRoute>}>
                    <Route path="dashboard" element={<ManagerDashboard />} />
                    <Route path="posts" element={<PendingPosts />} />
                    <Route path="posts/view/:id" element={<ViewManagerPostDetails />} />
                    <Route path="posts/approved" element={<ApprovedPosts />} />
                    <Route path="posts/rejected" element={<RejectedPosts />} />
                    <Route path="approvals/approve" element={<ApprovePost />} />
                    <Route path="approvals/reject" element={<RejectPost />} />
                    <Route path="approvals/request-changes" element={<RequestManagerChanges />} />
                    <Route path="publishing" element={<ManagerPublishManagement />} />
                    <Route path="publishing/scheduled" element={<ManagerScheduledPosts />} />
                    <Route path="publishing/published" element={<ManagerPublishedPosts />} />
                    <Route path="publishing/failed" element={<ManagerFailedPosts />} />
                    <Route path="publishing/history" element={<ManagerPublishingHistory />} />
                    <Route path="calendar" element={<ManagerCalendar />} />
                    <Route path="assignments" element={<ManageAssignments />} />
                    <Route path="team" element={<TeamActivities />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="change-password" element={<ChangePassword />} />
                </Route>

                {/* Client */}
                <Route path="/client" element={<ProtectedRoute role="Client"><ClientLayout /></ProtectedRoute>}>
                    <Route path="dashboard" element={<ClientDashboard />} />
                    <Route path="posts" element={<MyAssignedPosts />} />
                    <Route path="posts/view/:id" element={<ViewClientPostDetails />} />
                    <Route path="review" element={<ReviewPosts />} />
                    <Route path="review/request-changes" element={<RequestClientChanges />} />
                    <Route path="review/history" element={<ApprovalHistory />} />
                    <Route path="feedback" element={<GiveFeedback />} />
                    <Route path="calendar" element={<ClientPostCalendar />} />
                    <Route path="calendar/scheduled" element={<ClientScheduledPosts />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="change-password" element={<ChangePassword />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
