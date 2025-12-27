const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// ✅ PROFILE ROUTE
router.get("/profile", authMiddleware(), (req, res) => {
  res.status(200).json({
    user: req.user
  });
});

module.exports = router;
