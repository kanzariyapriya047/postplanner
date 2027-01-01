
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Protect Routes
const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                message: "Not Authorized. Please Login First."
            });
        }

        // Verify Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find user using string ID or ObjectId
        const user = await User.collection.findOne(
            { _id: decoded.id },
            { projection: { password: 0 } }
        );

        if (!user) {
            return res.status(401).json({
                message: "User Not Found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        console.log("AUTH ERROR:", error.message);

        return res.status(401).json({
            message: "Invalid or Expired Token"
        });
    }
};

module.exports = { protect };
