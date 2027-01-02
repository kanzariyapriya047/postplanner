import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";
import { AuthContext } from "../../context/AuthContext";

const ChangePassword = () => {
    const navigate = useNavigate();
    const { user, token, logout } = useContext(AuthContext);
    const rolePaths = { Admin: "/admin", Creator: "/creator", Manager: "/manager", Client: "/client" };
    const profilePath = `${rolePaths[user?.role] || ""}/profile`;

    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (formData.newPassword !== formData.confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        try {
            if (!token) {
                logout();
                navigate("/login");
                return;
            }

            const response = await axios.put(
                `${API_BASE_URL}/auth/change-password`,
                {
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(response.data.message || "Password changed successfully.");

            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

            setTimeout(() => navigate(profilePath, { replace: true, state: { passwordChanged: true } }), 1000);

        } catch (err) {
            if (err.response?.status === 401) {
                logout();
                navigate("/login");
                return;
            }
            setError(err.response?.data?.message || "Unable to change password.");
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Change Password</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Current Password</label>
                        <input
                            type="password"
                            name="currentPassword"
                            value={formData.currentPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="newPassword"
                            value={formData.newPassword}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            minLength="6"
                            required
                        />
                    </div>

                    <button type="submit">
                        Update Password
                    </button>
                </form>

                {message && (
                    <p className="success-message">{message}</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <p>
                    <Link to={profilePath}>Back to Profile</Link>
                </p>
            </div>
        </div>
    );
};

export default ChangePassword;
