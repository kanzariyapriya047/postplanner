import { Link } from "react-router-dom";
import UiIcon from "./UiIcon";
import "./DashboardOverview.css";

function DashboardOverview({ role, title, description, primaryAction, sections }) {
    return (
        <div className="workspace-dashboard">
            <section className="workspace-dashboard-hero">
                <div className="workspace-dashboard-copy">
                    <p className="workspace-dashboard-kicker"><span /> {role} WORKSPACE</p>
                    <h1>{title}</h1>
                    <p className="workspace-dashboard-description">{description}</p>
                    <Link className="workspace-dashboard-primary" to={primaryAction.to}>
                        {primaryAction.label}
                        <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>

                <aside className="workspace-dashboard-flow" aria-label="Content workflow">
                    <div className="dashboard-flow-heading">
                        <span className="dashboard-flow-mark"><UiIcon name="activity" size={16} /></span>
                        <div><strong>Content workflow</strong><small>From first idea to published post</small></div>
                    </div>
                    <div className="dashboard-flow-steps">
                        <div><span className="dashboard-flow-number">01</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Plan</span></div>
                        <div><span className="dashboard-flow-number">02</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Create</span></div>
                        <div><span className="dashboard-flow-number">03</span><span className="dashboard-flow-line" /><span className="dashboard-flow-label">Review</span></div>
                        <div><span className="dashboard-flow-number">04</span><span className="dashboard-flow-label">Publish</span></div>
                    </div>
                    <p className="dashboard-flow-note"><span /> Keep your work moving at every stage.</p>
                </aside>
            </section>

            <section className="workspace-dashboard-sections" aria-labelledby="workspace-sections-title">
                <div className="workspace-dashboard-section-heading">
                    <div>
                        <p className="workspace-dashboard-kicker">YOUR WORKSPACE</p>
                        <h2 id="workspace-sections-title">Quick access</h2>
                    </div>
                    <span>{sections.length} sections</span>
                </div>
                <div className="workspace-dashboard-grid">
                    {sections.map((section, index) => (
                        <Link className="workspace-dashboard-card" to={section.to} key={section.title}>
                            <div className="workspace-card-top">
                                <span className={"workspace-card-icon workspace-card-icon-" + (index % 4)}>
                                    <UiIcon name={section.title} size={17} />
                                </span>
                                <span className="workspace-card-number">0{index + 1}</span>
                            </div>
                            <h3>{section.title}</h3>
                            <p>{section.description}</p>
                            <span className="workspace-card-link">
                                Open section <span aria-hidden="true">&rarr;</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default DashboardOverview;