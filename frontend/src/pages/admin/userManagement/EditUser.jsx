
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../../../utils/constants";

function EditUser() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobileNumber: "",
        role: "",
        status: ""
    });

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/users/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const user = response.data.data || response.data;

                setFormData({
                    name: user.name || "",
                    email: user.email || "",
                    mobileNumber: user.mobileNumber || "",
                    role: user.role || "",
                    status: user.status || "Active"
                });
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load user."
                );
            }
        };

        fetchUser();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            const token = localStorage.getItem("token");

            const response = await axios.put(
                `${API_BASE_URL}/users/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message || "User updated successfully!");

            setTimeout(() => {
                navigate("/admin/users");
            }, 1500);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to update user."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Edit User</h1>
            <p className="form-page-intro">Update this team member details and access.</p>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <form className="form-card" onSubmit={handleSubmit}>
                <label>Name:</label>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Mobile Number:</label>
                <input
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                />

                <label>Role:</label>
                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="Admin">Admin</option>
                    <option value="Creator">Creator</option>
                    <option value="Manager">Manager</option>
                    <option value="Client">Client</option>
                </select>

                <label>Status:</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <button type="submit">Update User</button>
            </form>

            {message && <p style={{ color: "green" }}>{message}</p>}
        </div>
    );
}

export default EditUser;
