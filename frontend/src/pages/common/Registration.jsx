import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../utils/constants";
import BrandLogo from "../../components/common/BrandLogo";
import "../../App.css";
import "./Login.css";
import "./Registration.css";

function Registration() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: "", email: "", password: "", mobileNumber: "", role: "Client" });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (event) => {
        setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        setError("");
        setIsSubmitting(true);

        try {
            const response = await axios.post(`${API_BASE_URL}/auth/register`, formData);
            setMessage(response.data.message || "Registration successful. Redirecting to login...");
            window.setTimeout(() => navigate("/login"), 1500);
        } catch (registrationError) {
            setError(registrationError.response?.data?.message || "Registration failed. Please check your details and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="login-page registration-page">
            <header className="login-header">
                <BrandLogo />
                <Link className="login-back-link" to="/">Back to home <span aria-hidden="true">&rarr;</span></Link>
            </header>
            <div className="login-layout registration-layout">
                <section className="login-story registration-story" aria-labelledby="registration-story-title">
                    <div className="login-story-orb" />
                    <p className="login-kicker"><span /> YOUR TEAM'S SOCIAL WORKSPACE</p>
                    <h1 id="registration-story-title">Make space<br />for <em>good work.</em></h1>
                    <p className="login-story-copy">Bring your team, content, and approvals together. A more organized publishing routine starts here.</p>
                    <div className="registration-benefits">
                        <div><span>01</span><p><strong>One shared plan</strong><small>See what is being created and when.</small></p></div>
                        <div><span>02</span><p><strong>Clear team handoffs</strong><small>Keep reviews and feedback moving.</small></p></div>
                        <div><span>03</span><p><strong>Confident publishing</strong><small>Stay on top of every scheduled post.</small></p></div>
                    </div>
                    <div className="login-story-foot"><span className="login-story-check">OK</span> Set up your workspace in a few steps</div>
                </section>

                <section className="login-form-side registration-form-side" aria-labelledby="registration-form-title">
                    <div className="login-card registration-card">
                        <div className="login-card-heading"><span className="login-card-symbol">p</span><p className="login-form-kicker">GET STARTED</p><h2 id="registration-form-title">Create your account</h2><p>Tell us a little about yourself and your role.</p></div>
                        <form className="login-form registration-form" onSubmit={handleSubmit}>
                            <div className="registration-fields-grid">
                                <div className="login-field registration-full-field"><label htmlFor="register-name">Full name</label><input id="register-name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="Your name" required /></div>
                                <div className="login-field"><label htmlFor="register-email">Email address</label><input id="register-email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@company.com" required /></div>
                                <div className="login-field"><label htmlFor="register-mobile">Mobile number</label><input id="register-mobile" type="tel" name="mobileNumber" autoComplete="tel" value={formData.mobileNumber} onChange={handleChange} placeholder="Your phone number" required /></div>
                                <div className="login-field"><label htmlFor="register-password">Password</label><input id="register-password" type="password" name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} placeholder="Create a password" required /></div>
                                <div className="login-field"><label htmlFor="register-role">I am joining as</label><select id="register-role" name="role" value={formData.role} onChange={handleChange}><option value="Client">Client</option><option value="Creator">Creator</option><option value="Manager">Manager</option></select></div>
                            </div>
                            {message && <p className="registration-message" role="status">{message}</p>}
                            {error && <p className="login-error" role="alert">{error}</p>}
                            <button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Creating account..." : "Create account"}<span aria-hidden="true">&rarr;</span></button>
                        </form>
                        <div className="login-register">Already have an account? <Link to="/login">Log in <span aria-hidden="true">&rarr;</span></Link></div>
                    </div>
                    <p className="login-security-note"><span aria-hidden="true">*</span> Your details stay within your workspace.</p>
                </section>
            </div>
            <footer className="login-footer"><span>PostPlanner</span><span>Plan together. Publish with confidence.</span></footer>
        </main>
    );
}

export default Registration;
