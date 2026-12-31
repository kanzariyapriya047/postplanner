// Validate email
export const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);
};

// Validate mobile number
export const validateMobileNumber = (number) => {
    const mobilePattern = /^[0-9]{10}$/;

    return mobilePattern.test(number);
};

// Validate password
export const validatePassword = (password) => {
    return password.length >= 6;
};

// Validate required field
export const validateRequired = (value) => {
    return value !== null &&
        value !== undefined &&
        value.toString().trim() !== "";
};

// Validate URL
export const validateURL = (url) => {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

// Validate post title
export const validatePostTitle = (title) => {
    return title.trim().length >= 3;
};

// Validate feedback
export const validateFeedback = (feedback) => {
    return feedback.trim().length >= 5;
};