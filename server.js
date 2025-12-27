const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

// ✅ CORS (IMPORTANT for refresh token cookie)
app.use(
  cors({
    origin: "http://localhost:3000", // frontend URL
    credentials: true
  })
);

// ✅ Middleware
app.use(express.json());
app.use(cookieParser()); // REQUIRED for refresh token

// ✅ DB Connection
connectDB();

// ✅ Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// ✅ Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
