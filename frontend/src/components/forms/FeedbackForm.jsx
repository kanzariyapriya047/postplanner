import { useState } from "react";

const FeedbackForm = ({
    posts = [],
    initialData = {},
    onSubmit,
    submitText = "Submit Feedback"
}) => {
    const [formData, setFormData] = useState({
        postId: initialData.postId?._id || initialData.postId || "",
        feedbackText: initialData.feedbackText || ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Select Post</label>

                <select
                    name="postId"
                    value={formData.postId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Post</option>

                    {posts.map((post) => (
                        <option key={post._id} value={post._id}>
                            {post.postTitle}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Feedback</label>

                <textarea
                    name="feedbackText"
                    value={formData.feedbackText}
                    onChange={handleChange}
                    placeholder="Enter your feedback..."
                    rows="5"
                    required
                />
            </div>

            <button type="submit">
                {submitText}
            </button>
        </form>
    );
};

export default FeedbackForm;