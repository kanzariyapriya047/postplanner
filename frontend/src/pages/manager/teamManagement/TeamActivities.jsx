
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function TeamActivities() {
    const [activities, setActivities] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/activity-logs`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setActivities(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load team activities.");
            }
        };

        fetchActivities();
    }, []);

    return (
        <div>
            <h2>Team Activities</h2>

            {error && <p>{error}</p>}

            {activities.length === 0 && !error ? (
                <p>No team activities found.</p>
            ) : (
                <ManagementTableTools records={activities}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Activity Type</th>
                            <th>Description</th>
                            <th>Activity Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.userId?.name || "Not available"}
                                </td>

                                <td>{item.activityType}</td>

                                <td>{item.description}</td>

                                <td>
                                    {item.activityDate
                                        ? new Date(item.activityDate).toLocaleDateString()
                                        : "Not available"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                
</table>
                
)}</ManagementTableTools>
            )}
        </div>
    );
}

export default TeamActivities;
