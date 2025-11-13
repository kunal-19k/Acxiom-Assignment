import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Signup.css";

const Signup = () => {
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
    category: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.mobile) {
      return alert("Please fill all required fields!");
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:5000/api/auth/signup", {
        ...formData,
        role: role.toLowerCase(),
      });
      setLoading(false);

      alert(`Signup successful as ${role.toUpperCase()}!`);
      navigate("/");
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h2>{role.toUpperCase()} Signup</h2>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </select>

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <input type="tel" name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} required />
          {role === "vendor" && (
            <select name="category" value={formData.category} onChange={handleChange} required>
              <option value="">Select category</option>
              <option value="decoration">Decoration</option>
              <option value="sound">Sound</option>
              <option value="food">Food</option>
              <option value="other">Other</option>
            </select>
          )}
          <button type="submit" disabled={loading}>{loading ? "Registering..." : "Sign Up"}</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
