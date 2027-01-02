
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../../../utils/constants";
import ManagementTableTools from "../../../components/common/ManagementTableTools";

function MediaLibrary() {
    const [media, setMedia] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${API_BASE_URL}/media`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setMedia(response.data.data || response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load media library."
                );
            }
        };

        fetchMedia();
    }, []);

    return (
        <div>
            <h2>Media Library</h2>

            {error && <p>{error}</p>}

            {media.length === 0 && !error ? (
                <p>No media files found.</p>
            ) : (
                <ManagementTableTools records={media}>{(visibleRows) => (
<table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>File Name</th>
                            <th>File Type</th>
                            <th>Uploaded Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibleRows.map((item) => (
                            <tr key={item._id}>
                                <td>{item.fileName}</td>
                                <td>{item.fileType}</td>
                                <td>
                                    {item.uploadedDate
                                        ? new Date(item.uploadedDate).toLocaleDateString()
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

export default MediaLibrary;
