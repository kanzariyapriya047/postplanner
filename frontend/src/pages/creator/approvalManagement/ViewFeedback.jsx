
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ViewFeedback() {
    const [feedback, setFeedback] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeedback = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/feedback`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setFeedback(response.data.data || response.data);

            } catch (error) {
                console.error(
                    "Feedback Error:",
                    error.response?.data || error.message
                );

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load feedback."
                );
            }
        };

        fetchFeedback();
    }, []);

    return (
        <div>
            <h2>View Post Feedback</h2>

            {error && <p>{error}</p>}

            {feedback.length === 0 && !error ? (
                <p>No feedback found.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Post</th>
                            <th>Feedback</th>
                            <th>Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {feedback.map((item) => (
                            <tr key={item._id}>
                                <td>
                                    {item.postId?.postTitle || item.postId}
                                </td>
                                <td>
                                    {item.commentText || item.feedbackText}
                                </td>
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

export default ViewFeedback;
