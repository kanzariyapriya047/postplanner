
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function ManageClients() {
    const [clients, setClients] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/clients`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setClients(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load clients."
                );
            }
        };

        fetchClients();
    }, []);

    return (
        <div>
            <h2>Manage Clients</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Client Name</th>
                        <th>Email</th>
                        <th>Mobile Number</th>
                        <th>Company Name</th>
                        <th>Address</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {clients.map((client) => (
                        <tr key={client._id || client.id}>
                            <td>{client.clientName}</td>
                            <td>{client.email}</td>
                            <td>{client.mobileNumber}</td>
                            <td>{client.companyName}</td>
                            <td>{client.address}</td>
                            <td>{client.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {error && <p>{error}</p>}

            {clients.length === 0 && !error && (
                <p>No clients found.</p>
            )}
        </div>
    );
}

export default ManageClients;
