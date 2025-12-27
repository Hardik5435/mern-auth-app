const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ======================
// SIGNUP (NO CHANGE LOGIC)
// ======================
exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({ message: "Signup successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ======================
// LOGIN (TWO TOKENS)
// ======================
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Wrong password" });
  }
  console.log("ACCESS SECRET:", process.env.ACCESS_TOKEN_SECRET);

  // 🔑 ACCESS TOKEN (SHORT LIFE)
  const accessToken = jwt.sign(
    { userId: user._id ,role: user.role},
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );

  // 🔁 REFRESH TOKEN (LONG LIFE)
  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" }
  );

  // 🍪 Store refresh token in cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict"
  });

  res.json({
    accessToken
  });
};

// ======================
// REFRESH TOKEN API (NEW)
// ======================
exports.refresh = (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.sendStatus(401);

  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET,
    (err, decoded) => {
      if (err) return res.sendStatus(403);

      const newAccessToken = jwt.sign(
        { userId: decoded.userId },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" }
      );

      res.json({ accessToken: newAccessToken });
    }
  );
};

// ======================
// LOGOUT (OPTIONAL BUT GOOD)
// ======================
exports.logout = (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out successfully" });
};
