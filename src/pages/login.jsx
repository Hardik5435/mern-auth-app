import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      console.log("LOGIN RESPONSE:", res.data);

      // Support multiple possible token field names returned by backend
      const token =
        res.data?.accessToken || res.data?.token || res.data?.access_token || null;

      if (token) {
        const cleanToken = token.replace(/^"|"$/g, "").trim();
        localStorage.setItem("accessToken", cleanToken);

        // Also set default header so subsequent immediate requests include the token
        api.defaults.headers.common.Authorization = `Bearer ${cleanToken}`;

        // Debug: decode JWT payload (client-side) to verify structure
        // remove temporary debug decode logs

        navigate("/dashboard");
      } else {
        alert("Login succeeded but no access token returned");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
      <h2 className="auth-title">Login</h2>

        <input
          className="auth-input"
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />

        <button className="btn-primary" type="submit">Login</button>
            <p className="text-center mt-4 text-sm">
             Don’t have an account?{" "}
            <span className="auth-link" onClick={() => navigate("/signup")}>
            Signup
         </span>
       </p>
      </form>
      </div>
    </>
  );
}

export default Login;
