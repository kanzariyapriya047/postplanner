
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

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

            <ManagementTableTools
                records={clients}
                searchKeys={["clientName", "email", "companyName"]}
                stats={[
                    { label: "Total Clients", value: clients.length, icon: "clients", tone: "blue" },
                    { label: "Active Clients", value: clients.filter((client) => client.status === "Active").length, icon: "check", tone: "green" },
                    { label: "Inactive Clients", value: clients.filter((client) => client.status !== "Active").length, icon: "alert", tone: "red" },
                    { label: "Companies", value: new Set(clients.map((client) => client.companyName).filter(Boolean)).size, icon: "grid", tone: "purple" }
                ]}
                filters={[{ key: "status", label: "All Status", options: [{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }] }]}
                sortOptions={[{ value: "name", label: "Sort by: Client Name", key: "clientName", direction: "asc" }, { value: "company", label: "Sort by: Company", key: "companyName", direction: "asc" }]}
            >{(visibleClients) => <table className="management-table">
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
                    {visibleClients.map((client) => (
                        <tr key={client._id || client.id}>
                            <td>{client.clientName}</td>
                            <td>{client.email}</td>
                            <td>{client.mobileNumber}</td>
                            <td>{client.companyName}</td>
                            <td>{client.address}</td>
                            <td><span className={`management-status-badge ${client.status === "Active" ? "is-active" : "is-inactive"}`}><i aria-hidden="true" />{client.status || "Unknown"}</span></td>
                        </tr>
                    ))}
                    {visibleClients.length === 0 && <tr><td className="management-empty" colSpan="6">No clients match these search and filter settings.</td></tr>}
                </tbody>
            </table>}</ManagementTableTools>

            {error && <p>{error}</p>}

        </div>
    );
}

export default ManageClients;
