import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/admin/dashboard")
      .then((res) => setMessage(res.data.message))
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/login");
        }
      });
  }, []);

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {}

    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-md w-96 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">
          Admin Dashboard 👑
        </h2>

        <p className="mb-4 text-gray-700">
          {message || "Loading admin data..."}
        </p>

        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
