// Role-Based Access Control
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        // Check Logged-in User Role
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access Denied! You Do Not Have Permission."
            });
        }

        next();
    };
};

module.exports = authorizeRoles;