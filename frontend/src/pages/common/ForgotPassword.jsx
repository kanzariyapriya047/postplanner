import { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setMessage(
            "Password reset functionality is not connected to the backend yet."
        );
    };

    return (
        <div className="container">
            <div className="card">
                <h2>Forgot Password</h2>

                <p>Enter your registered email address.</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <button type="submit">
                        Reset Password
                    </button>
                </form>

                {message && (
                    <p className="error-message">{message}</p>
                )}

                <p>
                    <Link to="/login">Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;