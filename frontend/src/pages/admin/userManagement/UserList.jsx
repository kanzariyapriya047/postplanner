import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

const roleClass = (role) => String(role || "member").toLowerCase();

function formatDate(value) {
    if (!value) return "Not available";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Not available";
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).format(date).replaceAll("/", "-");
}

function ActionIcon({ name }) {
    const paths = {
        view: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
        edit: <><path d="m14 5 5 5" /><path d="M4 20l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10L4 20Z" /></>,
        delete: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" /></>
    };
    return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function RoleIcon({ role }) {
    const paths = {
        Admin: <><path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
        Creator: <><path d="m14 4 6 6" /><path d="M4 20l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10L4 20Z" /></>,
        Manager: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" /></>,
        Client: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-9a3 3 0 1 0-1-5.8M18 14a5 5 0 0 1 3 5v1" /></>
    };

    return <svg className={`management-role-icon role-${roleClass(role)}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[role] || paths.Client}</svg>;
}

function UserList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [busyUserId, setBusyUserId] = useState("");

    const getHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem("token")}` });

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get(`${API_BASE_URL}/users`, { headers: getHeaders() });
                setUsers(response.data.data || response.data);
            } catch (requestError) {
                setError(requestError.response?.data?.message || "Unable to load users.");
            }
        };
        fetchUsers();
    }, []);

    const deleteUser = async (user) => {
        const userId = user._id || user.id;
        if (!userId || !window.confirm(`Delete ${user.name || "this user"}?`)) return;
        setBusyUserId(userId);
        setError("");
        try {
            await axios.delete(`${API_BASE_URL}/users/${userId}`, { headers: getHeaders() });
            setUsers((current) => current.filter((item) => (item._id || item.id) !== userId));
        } catch (requestError) {
            setError(requestError.response?.data?.message || "Unable to delete user.");
        } finally {
            setBusyUserId("");
        }
    };

    return (
        <section className="management-page">
            <header className="management-heading">
                <div><span className="management-eyebrow">TEAM DIRECTORY</span><h1>User Management</h1><p>Manage workspace members, roles, and account access.</p></div>
                <Link className="management-primary-action" to="/admin/users/add"><span aria-hidden="true">+</span> Add New User</Link>
            </header>

            {error && <p className="management-error" role="alert">{error}</p>}

            <ManagementTableTools
                records={users}
                searchKeys={["name", "email"]}
                stats={[
                    { label: "Total Users", value: users.length, icon: "users", tone: "blue" },
                    { label: "Active Users", value: users.filter((user) => user.status === "Active").length, icon: "check", tone: "green" },
                    { label: "Inactive Users", value: users.filter((user) => user.status !== "Active").length, icon: "alert", tone: "red" },
                    { label: "User Roles", value: new Set(users.map((user) => user.role).filter(Boolean)).size, icon: "shield", tone: "purple" }
                ]}
                filters={[
                    { key: "role", label: "All Roles", options: ["Admin", "Creator", "Manager", "Client"].map((role) => ({ value: role, label: role })) },
                    { key: "status", label: "All Status", options: [{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }] }
                ]}
                sortOptions={[
                    { value: "newest", label: "Sort by: Newest First", key: "createdDate", direction: "desc" },
                    { value: "oldest", label: "Sort by: Oldest First", key: "createdDate", direction: "asc" },
                    { value: "name", label: "Sort by: Name A to Z", key: "name", direction: "asc" },
                    { value: "name-desc", label: "Sort by: Name Z to A", key: "name", direction: "desc" }
                ]}
            >{(visibleUsers) => <div className="management-table-wrap">
                <table className="management-table user-management-table">
                    <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Registration Date</th><th>Actions</th></tr></thead>
                    <tbody>
                        {visibleUsers.map((user) => {
                            const userId = user._id || user.id;
                            const imagePath = user.profileImage
                                ? (user.profileImage.startsWith("http") ? user.profileImage : `${API_BASE_URL.replace(/\/api\/?$/, "")}/${user.profileImage.replace(/^\/+/, "")}`)
                                : "";
                            const active = user.status === "Active";
                            return <tr key={userId || user.email}>
                                <td><div className="management-user-cell"><span className={`management-avatar role-${roleClass(user.role)}`}>{imagePath ? <img src={imagePath} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : null}<RoleIcon role={user.role} /></span><strong>{user.name || "Unnamed user"}</strong></div></td>
                                <td className="management-email-cell">{user.email || "Not provided"}</td>
                                <td><span className={`management-role-badge role-${roleClass(user.role)}`}><i aria-hidden="true" />{user.role || "Unassigned"}</span></td>
                                <td><span className={`management-status-badge ${active ? "is-active" : "is-inactive"}`}><i aria-hidden="true" />{user.status || "Unknown"}</span></td>
                                <td className="management-date-cell">{formatDate(user.createdDate || user.createdAt)}</td>
                                <td><div className="management-row-actions">
                                    {userId && <Link className="management-icon-button is-view" to={`/admin/users/view/${userId}`} aria-label={`View ${user.name}`} title="View details"><ActionIcon name="view" /></Link>}
                                    {userId && <Link className="management-icon-button is-edit" to={`/admin/users/edit/${userId}`} aria-label={`Edit ${user.name}`} title="Edit user"><ActionIcon name="edit" /></Link>}
                                    <button className="management-icon-button is-delete" type="button" aria-label={`Delete ${user.name}`} title="Delete user" disabled={!userId || busyUserId === userId} onClick={() => deleteUser(user)}><ActionIcon name="delete" /></button>
                                </div></td>
                            </tr>;
                        })}
                        {visibleUsers.length === 0 && !error && <tr><td className="management-empty" colSpan="6">{users.length ? "No users match these search and filter settings." : "No users found. Add a workspace member to get started."}</td></tr>}
                    </tbody>
                </table>
            </div>}</ManagementTableTools>
        </section>
    );
}

export default UserList;
