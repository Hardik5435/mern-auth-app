import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
      e.preventDefault(); 
    try {
      const res = await api.post("/auth/signup", {
        email,
        password
      });

      alert(res.data.message);
      navigate("/login"); // 👉 go to login after signup
    } catch (error) {
      alert(
        error.response?.data?.message || "Signup failed"
      );
    }
  };

  return (
    <>
      <div className="auth-container">
       <form className="auth-card" onSubmit={handleSignup}>
      <h2 className="auth-title">Signup</h2>

      <input
        className="auth-input"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        className="auth-input"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button className="btn-primary" >Signup</button>
    </form>
      </div>  
    </>
  );
}

export default Signup;
