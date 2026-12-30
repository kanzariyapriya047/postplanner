const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        let uploadPath;

        if (file.mimetype.startsWith("image/")) {
            uploadPath = "uploads/images";
        } 
        else if (file.mimetype.startsWith("video/")) {
            uploadPath = "uploads/videos";
        } 
        else {
            return cb(new Error("Only Image and Video Files Are Allowed"));
        }

        // Create folder if not exists
        fs.mkdirSync(uploadPath, { recursive: true });

        cb(null, uploadPath);
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(null, uniqueName + path.extname(file.originalname));
    }
});

// File Filter
const fileFilter = (req, file, cb) => {
    if (
        file.mimetype.startsWith("image/") ||
        file.mimetype.startsWith("video/")
    ) {
        cb(null, true);
    } else {
        cb(new Error("Invalid File Type"));
    }
};

// Multer Upload
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 50 * 1024 * 1024 // 50 MB
    }
});

module.exports = upload;