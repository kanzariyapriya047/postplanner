import { useState } from "react";

const ClientForm = ({
    initialData = {},
    onSubmit,
    submitText = "Save Client"
}) => {
    const [formData, setFormData] = useState({
        clientName: initialData.clientName || "",
        email: initialData.email || "",
        mobileNumber: initialData.mobileNumber || "",
        companyName: initialData.companyName || "",
        address: initialData.address || "",
        status: initialData.status || "Active"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Client Name</label>
                <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Mobile Number</label>
                <input
                    type="tel"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Company Name</label>
                <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Address</label>
                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            <button type="submit">
                {submitText}
            </button>
        </form>
    );
};

export default ClientForm;