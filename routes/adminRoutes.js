const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/dashboard",
  authMiddleware(["admin"]),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

module.exports = router;
