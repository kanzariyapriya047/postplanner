const nodemailer = require("nodemailer");

// Create Email Transporter
const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send Email Service
const sendEmailService = async (to, subject, message) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: to,
            subject: subject,
            text: message
        };

        const info = await transporter.sendMail(mailOptions);

        return info;

    } catch (error) {
        throw new Error("Email Sending Failed: " + error.message);
    }
};

// Verify Email Configuration
const verifyEmailService = async () => {
    return await transporter.verify();
};

// Export Services
module.exports = {
    sendEmailService,
    verifyEmailService
};