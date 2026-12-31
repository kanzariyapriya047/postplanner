// Format date
export const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN");
};

// Format date and time
export const formatDateTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN");
};

// Get user initials
export const getInitials = (name) => {
    if (!name) return "";

    return name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase();
};

// Capitalize first letter
export const capitalize = (text) => {
    if (!text) return "";

    return text.charAt(0).toUpperCase() + text.slice(1);
};

// Check empty value
export const isEmpty = (value) => {
    return (
        value === null ||
        value === undefined ||
        value.toString().trim() === ""
    );
};

// Get status CSS class
export const getStatusClass = (status) => {
    if (!status) return "";

    return status.toLowerCase().replaceAll(" ", "-");
};

// Format mobile number
export const formatMobileNumber = (number) => {
    if (!number) return "";

    return number.toString();
};