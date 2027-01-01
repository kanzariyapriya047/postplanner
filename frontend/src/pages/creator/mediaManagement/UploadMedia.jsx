
import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";

function UploadMedia() {
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select a file.");
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const formData = new FormData();
            formData.append("file", file);

            await axios.post(
                `${API_BASE_URL}/media`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Media uploaded successfully!");
            setFile(null);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to upload media. Please check your backend upload route."
            );
        }
    };

    return (
        <div className="form-page">
            <h1 className="form-page-heading">Upload Media</h1>
            <p className="form-page-intro">Add an image or video to your shared content library.</p>

            {error && <p>{error}</p>}

            <form className="form-card" onSubmit={handleSubmit}>
                <label>Select Image or Video:</label>
                <br /><br />

                <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                />

                <br /><br />

                <button type="submit">Upload Media</button>
            </form>
        </div>
    );
}

export default UploadMedia;
