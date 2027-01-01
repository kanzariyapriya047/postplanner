import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Profile = () => {
    const { user } = useContext(AuthContext);
    const rolePaths = { Admin: "/admin", Creator: "/creator", Manager: "/manager", Client: "/client" };

    if (!user) {
        return (
            <div className="container">
                <h2>Please login to view your profile.</h2>
                <Link to="/login">Login</Link>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="card">
                <h2>My Profile</h2>

                <div className="profile-details">
                    <p>
                        <strong>Name:</strong> {user.name}
                    </p>

                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>

                    <p>
                        <strong>Role:</strong> {user.role}
                    </p>

                    <p>
                        <strong>User ID:</strong> {user.id}
                    </p>
                </div>

                <Link to={`${rolePaths[user.role] || ""}/change-password`}>
                    Change Password
                </Link>
            </div>
        </div>
    );
};

export default Profile;
