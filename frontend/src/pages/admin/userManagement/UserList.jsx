
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function UserList() {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/users`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setUsers(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load users."
                );
            }
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <h2>User Management</h2>

            <Link to="/admin/users/add">
                <button>Add New User</button>
            </Link>

            {error && <p>{error}</p>}

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile Number</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user._id || user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.mobileNumber}</td>
                            <td>{user.role}</td>
                            <td>{user.status}</td>
                            <td>
                                <Link to={`/admin/users/view/${user._id || user.id}`}>
                                    View
                                </Link>
                                {" | "}
                                <Link to={`/admin/users/edit/${user._id || user.id}`}>
                                    Edit
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {users.length === 0 && !error && (
                <p>No users found.</p>
            )}
        </div>
    );
}

export default UserList;
