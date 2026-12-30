// Validate Required Fields
const validateFields = (requiredFields) => {
    return (req, res, next) => {
        const missingFields = requiredFields.filter((field) => {
            return (
                req.body[field] === undefined ||
                req.body[field] === null ||
                req.body[field] === ""
            );
        });

        if (missingFields.length > 0) {
            return res.status(400).json({
                message: "Please Fill All Required Fields",
                missingFields: missingFields
            });
        }

        next();
    };
};

module.exports = validateFields;