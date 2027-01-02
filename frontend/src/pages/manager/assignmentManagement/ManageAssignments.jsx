
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function ManageAssignments() {
    const [assignments, setAssignments] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/assignments`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setAssignments(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load assignments. Please check the API.");
            }
        };

        fetchAssignments();
    }, []);

    return (
        <div>
            <h2>Manage Assignments</h2>

            {error && <p>{error}</p>}

            {assignments.length === 0 && !error ? (
                <p>No assignments found.</p>
            ) : (
                <ManagementTableTools records={assignments}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Assigned To</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.postId?.postTitle ||
                                        item.postTitle ||
                                        "Not available"}
                                </td>

                                <td>
                                    {item.assignedTo?.name ||
                                        item.assignedTo ||
                                        "Not available"}
                                </td>

                                <td>{item.status || "Not available"}</td>
                            </tr>
                        ))}
                    </tbody>
                
</table>
                
)}</ManagementTableTools>
            )}
        </div>
    );
}

export default ManageAssignments;
