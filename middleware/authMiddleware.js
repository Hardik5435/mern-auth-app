const jwt = require("jsonwebtoken");

module.exports = (roles = []) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      req.user = decoded;

      // Role-based access
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      next();
    } catch (err) {
      // verification error (do not expose token/secret)
      // ⏳ Token expired → frontend will refresh
      if (err.name === "TokenExpiredError") {
        return res.sendStatus(403);
      }

      return res.status(401).json({ message: "Invalid token" });
    }
  };
};
