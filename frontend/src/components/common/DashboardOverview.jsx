import { Link } from "react-router-dom";
import "./DashboardOverview.css";

function DashboardOverview({ role, title, description, primaryAction, sections }) {
    return (
        <div className="workspace-dashboard">
            <section className="workspace-dashboard-hero">
                <div className="workspace-dashboard-copy">
                    <p className="workspace-dashboard-kicker"><span /> {role} WORKSPACE</p>
                    <h1>{title}</h1>
                    <p className="workspace-dashboard-description">{description}</p>
                    <Link className="workspace-dashboard-primary" to={primaryAction.to}>{primaryAction.label}<span aria-hidden="true">&rarr;</span></Link>
                </div>
                <div className="workspace-dashboard-flow" aria-label="PostPlanner workflow">
                    <div className="dashboard-flow-heading"><span className="dashboard-flow-mark">p</span><div><strong>PostPlanner workflow</strong><small>One clear path from idea to publish</small></div></div>
                    <div className="dashboard-flow-steps">
                        <div><span className="dashboard-flow-number">01</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Plan</span></div>
                        <div><span className="dashboard-flow-number">02</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Review</span></div>
                        <div><span className="dashboard-flow-number">03</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Publish</span></div>
                    </div>
                    <p className="dashboard-flow-note"><span /> Your team workspace is ready when you are.</p>
                </div>
            </section>

            <section className="workspace-dashboard-sections" aria-labelledby="workspace-sections-title">
                <div className="workspace-dashboard-section-heading"><div><p className="workspace-dashboard-kicker">YOUR TOOLS</p><h2 id="workspace-sections-title">Choose where to go next</h2></div><span>{sections.length} sections</span></div>
                <div className="workspace-dashboard-grid">
                    {sections.map((section, index) => (
                        <Link className="workspace-dashboard-card" to={section.to} key={section.title}>
                            <div className="workspace-card-top"><span className={`workspace-card-icon workspace-card-icon-${index % 4}`}>{section.icon}</span><span className="workspace-card-number">0{index + 1}</span></div>
                            <h3>{section.title}</h3>
                            <p>{section.description}</p>
                            <span className="workspace-card-link">Open section <span aria-hidden="true">&rarr;</span></span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default DashboardOverview;
