import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function AdminRoute({ children }) {
  const accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    return <Navigate to="/login" />;
  }

  try {
    const decoded = jwtDecode(accessToken);

    if (decoded.role !== "admin") {
      return <Navigate to="/dashboard" />;
    }

    return children;
  } catch (error) {
    // ❌ token invalid or corrupted
    localStorage.removeItem("accessToken");
    return <Navigate to="/login" />;
  }
}

export default AdminRoute;
