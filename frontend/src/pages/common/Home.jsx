import { Link } from "react-router-dom";
import BrandLogo from "../../components/common/BrandLogo";
import "../../App.css";

const features = [
    { number: "01", title: "Plan together", description: "Keep every campaign, channel, and deadline in one clear workspace.", icon: "+" },
    { number: "02", title: "Review with confidence", description: "Bring creators, managers, and clients into a simple approval flow.", icon: ">" },
    { number: "03", title: "Publish on time", description: "See what is coming up and keep your publishing calendar on track.", icon: "o" },
];

function Home() {
    return (
        <main className="home-page">
            <nav className="home-nav" aria-label="Main navigation">
                <BrandLogo />
                <div className="home-nav-links"><a href="#features">What you can do</a><Link className="home-login-link" to="/login">Log in</Link><Link className="home-nav-cta" to="/register">Get started <span aria-hidden="true">&rarr;</span></Link></div>
            </nav>

            <section className="home-hero">
                <div className="home-hero-copy">
                    <p className="home-eyebrow"><span /> YOUR TEAM'S SOCIAL WORKSPACE</p>
                    <h1>Good ideas deserve<br /><em>a plan.</em></h1>
                    <p className="home-intro">From the first draft to the final approval, bring your social content into one calm, collaborative place.</p>
                    <div className="home-actions"><Link className="home-primary-button" to="/register">Start planning <span aria-hidden="true">&rarr;</span></Link><Link className="home-secondary-link" to="/login">I already have an account <span aria-hidden="true">&rarr;</span></Link></div>
                    <div className="home-proof"><span className="home-proof-icon">OK</span> A smoother workflow for your whole team</div>
                </div>

                <div className="home-visual" aria-label="Illustration of a social content calendar">
                    <div className="home-orbit home-orbit-one" /><div className="home-orbit home-orbit-two" />
                    <div className="home-spark home-spark-one">*</div><div className="home-spark home-spark-two">+</div>
                    <div className="home-calendar">
                        <div className="home-calendar-top"><div><span className="home-calendar-label">YOUR CONTENT PLAN</span><h2>Coming up</h2></div><span className="home-calendar-menu">...</span></div>
                        <div className="home-week"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span></div>
                        <div className="home-days">{[12, 13, 14, 15, 16].map((day, index) => <span className={index === 2 ? "home-day active" : "home-day"} key={day}>{day}</span>)}</div>
                        <div className="home-post-card home-post-purple"><span className="home-post-art">*</span><div><strong>Summer collection</strong><small>Instagram / 10:30 AM</small></div><span className="home-post-status">Ready</span></div>
                        <div className="home-post-card home-post-peach"><span className="home-post-art">&rarr;</span><div><strong>A little behind the scenes</strong><small>LinkedIn / 2:00 PM</small></div><span className="home-post-status">Review</span></div>
                        <div className="home-calendar-foot"><span className="home-live-dot" /> Your week is taking shape</div>
                    </div>
                    <div className="home-floating-note"><span className="home-note-check">OK</span><div><strong>Approved!</strong><small>One less thing to chase.</small></div></div>
                    <div className="home-floating-tag">made for teams <span>+</span></div>
                </div>
                <div className="home-scroll-hint"><span /> A BETTER WAY TO PLAN CONTENT</div>
            </section>

            <section className="home-features" id="features">
                <div className="home-section-heading"><p className="home-eyebrow">LESS BACK AND FORTH. MORE GOOD WORK.</p><h2>Everything in its <em>right place.</em></h2><p>PostPlanner helps your team move from "what's next?" to "it's live."</p></div>
                <div className="home-feature-grid">{features.map((feature) => <article className="home-feature-card" key={feature.number}><div className="home-feature-top"><span>{feature.number}</span><span className="home-feature-icon">{feature.icon}</span></div><h3>{feature.title}</h3><p>{feature.description}</p></article>)}</div>
            </section>

            <footer className="home-footer"><BrandLogo /><span>Make room for better ideas.</span><div><Link to="/login">Log in</Link><Link to="/register">Create an account</Link></div></footer>
        </main>
    );
}

export default Home;
