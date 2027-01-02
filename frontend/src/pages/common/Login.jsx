import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import BrandLogo from "../../components/common/BrandLogo";
import "../../App.css";
import "./Login.css";

function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const passwordChanged = Boolean(location.state?.passwordChanged);
    const sessionExpired = Boolean(location.state?.sessionExpired);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        try {
            const user = await login(email, password);
            const destinations = {
                Admin: "/admin/dashboard",
                Creator: "/creator/dashboard",
                Manager: "/manager/dashboard",
                Client: "/client/dashboard",
            };
            if (destinations[user.role]) navigate(destinations[user.role]);
            else setError("Your account role could not be recognized. Please contact your administrator.");
        } catch (loginError) {
            setError(loginError.response?.data?.message || "Login failed. Check your details and try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="login-page">
            <header className="login-header">
                <BrandLogo />
                <Link className="login-back-link" to="/">Back to home <span aria-hidden="true">&rarr;</span></Link>
            </header>
            <div className="login-layout">
                <section className="login-story" aria-labelledby="login-story-title">
                    <div className="login-story-orb" />
                    <p className="login-kicker"><span /> YOUR TEAM'S SOCIAL WORKSPACE</p>
                    <h1 id="login-story-title">Good to have<br />you <em>back.</em></h1>
                    <p className="login-story-copy">Pick up where your team left off. Your ideas, approvals, and publishing plan are right here.</p>
                    <div className="login-quote-card"><span className="login-quote-mark">“</span><p>Great content starts with a team that can move together.</p><span className="login-quote-line" /></div>
                    <div className="login-story-foot"><span className="login-story-check">OK</span> A clearer way to create and publish</div>
                </section>

                <section className="login-form-side" aria-labelledby="login-form-title">
                    <div className="login-card">
                    <div className="login-card-heading"><span className="login-card-symbol">p</span><p className="login-form-kicker">WELCOME BACK</p><h2 id="login-form-title">Log in to your account</h2><p>{passwordChanged ? "Password updated. Log in with your new password." : sessionExpired ? "Your session expired. Log in again to continue." : "Enter your details to get back to work."}</p></div>
                        <form className="login-form" onSubmit={handleLogin}>
                            <div className="login-field"><label htmlFor="login-email">Email address</label><input id="login-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" required /></div>
                            <div className="login-field"><label htmlFor="login-password">Password</label><input id="login-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required /></div>
                            {error && <p className="login-error" role="alert">{error}</p>}
                            <button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Logging in..." : "Log in"}<span aria-hidden="true">&rarr;</span></button>
                        </form>
                        <div className="login-register">New to PostPlanner? <Link to="/register">Create an account <span aria-hidden="true">&rarr;</span></Link></div>
                    </div>
                    <p className="login-security-note"><span aria-hidden="true">*</span> Your workspace is reserved for your team.</p>
                </section>
            </div>
            <footer className="login-footer"><span>PostPlanner</span><span>Plan together. Publish with confidence.</span></footer>
        </main>
    );
}

export default Login;
