
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ApprovalHistory() {
    const [approvals, setApprovals] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchApprovals = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/approvals`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setApprovals(response.data.data || response.data);
            } catch (error) {
                setError("Unable to load approval history.");
            }
        };

        fetchApprovals();
    }, []);

    return (
        <div>
            <h2>Approval History</h2>

            {error && <p>{error}</p>}

            {approvals.length === 0 && !error ? (
                <p>No approval history found.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post Title</th>
                            <th>Status</th>
                            <th>Comment</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {approvals.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.postId?.postTitle || "Not available"}
                                </td>

                                <td>{item.status || "Not available"}</td>

                                <td>{item.comment || "No comment"}</td>

                                <td>
                                    {item.createdDate
                                        ? new Date(item.createdDate).toLocaleDateString()
                                        : "Not available"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ApprovalHistory;
