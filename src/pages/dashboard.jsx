import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Fetch protected profile
  useEffect(() => {
    if (!localStorage.getItem("accessToken")) {
      navigate("/login");
      return;
    }

    api
      .get("/user/profile")
      .then((res) => {
        setUser(res.data.user);
      })
      .catch((err) => {
        // On invalid/expired token, clear and redirect to login
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("accessToken");
          navigate("/login");
          return;
        }
      });
  }, [navigate]);

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {}

    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {user ? (
        <>
          <p>Welcome: {user.userId}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}

export default Dashboard;
