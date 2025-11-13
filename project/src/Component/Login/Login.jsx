import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [mode, setMode] = useState("user");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return alert("All fields required");

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password,
        role: mode.toLowerCase(),
      });
      setLoading(false);

      const userRole = response.data.user.role;
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", userRole);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert(`Welcome ${userRole.toUpperCase()}! Redirecting...`);

      if (userRole === "admin") navigate("/admin");
      else if (userRole === "vendor") navigate("/vendor");
      else navigate("/user");
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>

        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="user">User</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>

        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        </form>

        <p>Don’t have an account? <Link to="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
};

export default Login;
