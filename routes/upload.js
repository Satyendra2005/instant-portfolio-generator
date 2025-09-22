const express = require("express");
const upload = require("../middleware/upload");
const auth = require("../middleware/auth");

const router = express.Router();

router.use(auth);

// Upload image
router.post("/image", upload.single("image"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image file",
      });
    }

    // Construct the file URL
    const fileUrl = `/uploads/images/${req.file.filename}`;

    res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      fileUrl,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      success: false,
      message: "Error uploading file",
      error: error.message,
    });
  }
});

// Error handling middleware for multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large",
      });
    }
  }

  res.status(400).json({
    success: false,
    message: error.message,
  });
});

module.exports = router;
