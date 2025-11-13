import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css";

const Admin = () => {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "" });
  const [newVendor, setNewVendor] = useState({ name: "", email: "" });

  const token = localStorage.getItem("token");
  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  // Fetch users/vendors
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", axiosConfig);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch users");
    }
  };

  const fetchVendors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/vendors", axiosConfig);
      setVendors(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch vendors");
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchVendors();
  }, []);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return alert("All fields required");
    try {
      await axios.post("http://localhost:5000/api/admin/add", { ...newUser, role: "user" }, axiosConfig);
      setNewUser({ name: "", email: "" });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add user");
    }
  };

  const handleAddVendor = async (e) => {
    e.preventDefault();
    if (!newVendor.name || !newVendor.email) return alert("All fields required");
    try {
      await axios.post("http://localhost:5000/api/admin/add", { ...newVendor, role: "vendor" }, axiosConfig);
      setNewVendor({ name: "", email: "" });
      fetchVendors();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add vendor");
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/delete/${id}`, axiosConfig);
      type === "user" ? fetchUsers() : fetchVendors();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>Maintain Users</li>
          <li className={activeTab === "vendors" ? "active" : ""} onClick={() => setActiveTab("vendors")}>Maintain Vendors</li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </aside>

      <main className="admin-content">
        {activeTab === "users" && (
          <div className="admin-section">
            <h3>Maintain Users</h3>
            <form onSubmit={handleAddUser}>
              <input placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
              <input placeholder="Email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
              <button type="submit">Add User</button>
            </form>

            <table>
              <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Action</th></tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u._id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><button onClick={() => handleDelete("user", u._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "vendors" && (
          <div className="admin-section">
            <h3>Maintain Vendors</h3>
            <form onSubmit={handleAddVendor}>
              <input placeholder="Name" value={newVendor.name} onChange={(e) => setNewVendor({ ...newVendor, name: e.target.value })} />
              <input placeholder="Email" value={newVendor.email} onChange={(e) => setNewVendor({ ...newVendor, email: e.target.value })} />
              <button type="submit">Add Vendor</button>
            </form>

            <table>
              <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Action</th></tr>
              </thead>
              <tbody>
                {vendors.map((v) => (
                  <tr key={v._id}>
                    <td>{v._id}</td>
                    <td>{v.name}</td>
                    <td>{v.email}</td>
                    <td><button onClick={() => handleDelete("vendor", v._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
