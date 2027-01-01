
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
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

        // Match both legacy string IDs and MongoDB ObjectId user IDs.
        const decodedId = String(decoded.id || decoded._id || decoded.userId || decoded.sub || "");
        if (!decodedId) {
            return res.status(401).json({ message: "Invalid authentication token." });
        }
        const userQuery = /^[0-9a-fA-F]{24}$/.test(decodedId)
            ? { $or: [{ _id: decodedId }, { _id: new mongoose.Types.ObjectId(decodedId) }] }
            : { _id: decodedId };
        const user = await User.collection.findOne(
            userQuery,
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
