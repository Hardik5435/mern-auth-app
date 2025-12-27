const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  refresh,
  logout
} = require("../controllers/authController");

// AUTH ROUTES
router.post("/signup", signup);
router.post("/login", login);

// 🔁 Refresh access token
router.post("/refresh", refresh);

// 🚪 Logout user
router.post("/logout", logout);

module.exports = router;
