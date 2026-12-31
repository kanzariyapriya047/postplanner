
import { useState } from "react";

function SystemSettings() {
    const [settings, setSettings] = useState({
        appName: "PostPlanner",
        emailNotifications: true,
        postApproval: true,
        maintenanceMode: false
    });

    const handleChange = (e) => {
        const { name, type, checked, value } = e.target;

        setSettings({
            ...settings,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Settings are currently stored only in component state.
        // Backend saving can be connected later.
        alert("Settings updated successfully!");
    };

    return (
        <div>
            <h2>System Settings</h2>

            <form onSubmit={handleSubmit}>
                <label>Application Name</label>
                <br />

                <input
                    type="text"
                    name="appName"
                    value={settings.appName}
                    onChange={handleChange}
                />

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={settings.emailNotifications}
                        onChange={handleChange}
                    />
                    Enable Email Notifications
                </label>

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        name="postApproval"
                        checked={settings.postApproval}
                        onChange={handleChange}
                    />
                    Enable Post Approval
                </label>

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        name="maintenanceMode"
                        checked={settings.maintenanceMode}
                        onChange={handleChange}
                    />
                    Maintenance Mode
                </label>

                <br /><br />

                <button type="submit">Save Settings</button>
            </form>
        </div>
    );
}

export default SystemSettings;
