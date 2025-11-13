import React, { useState } from "react";
import "./Vendor.css";

const Vendor = () => {
  const [activeTab, setActiveTab] = useState("yourItem");
  const [items, setItems] = useState([
    { id: 1, name: "Plant Sensor", price: 500 },
    { id: 2, name: "Soil Moisture Meter", price: 300 },
  ]);
  const [newItem, setNewItem] = useState({ name: "", price: "" });

  // Add new item
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.price) {
      alert("Please fill all fields!");
      return;
    }
    const newEntry = {
      id: items.length + 1,
      name: newItem.name,
      price: parseFloat(newItem.price),
    };
    setItems([...items, newEntry]);
    setNewItem({ name: "", price: "" });
    alert("✅ Item added successfully!");
  };

  // Delete item
  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
    alert("🗑️ Item deleted successfully!");
  };

  // Logout
  const handleLogout = () => {
    alert("You have logged out successfully!");
    window.location.href = "/";
  };

  return (
    <div className="vendor-dashboard">
      {/* ---------- SIDEBAR ---------- */}
      <aside className="sidebar">
        <h2>Vendor Panel</h2>
        <ul>
          <li
            className={activeTab === "yourItem" ? "active" : ""}
            onClick={() => setActiveTab("yourItem")}
          >
            Your Item
          </li>
          <li
            className={activeTab === "addNewItem" ? "active" : ""}
            onClick={() => setActiveTab("addNewItem")}
          >
            Add New Item
          </li>
          <li
            className={activeTab === "transaction" ? "active" : ""}
            onClick={() => setActiveTab("transaction")}
          >
            Transaction
          </li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </aside>

      {/* ---------- MAIN CONTENT ---------- */}
      <main className="content">
        {/* YOUR ITEM */}
        {activeTab === "yourItem" && (
          <div className="section">
            <h3>📦 Your Items</h3>
            {items.length > 0 ? (
              <table className="item-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Item Name</th>
                    <th>Price (₹)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.price}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No items found.</p>
            )}
          </div>
        )}

        {/* ADD NEW ITEM */}
        {activeTab === "addNewItem" && (
          <div className="section">
            <h3>➕ Add New Item</h3>
            <form onSubmit={handleAddItem} className="form-section">
              <input
                type="text"
                placeholder="Item Name"
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.target.value })
                }
              />
              <input
                type="number"
                placeholder="Price (₹)"
                value={newItem.price}
                onChange={(e) =>
                  setNewItem({ ...newItem, price: e.target.value })
                }
              />
              <button type="submit">Add Item</button>
            </form>
          </div>
        )}

        {/* TRANSACTION */}
        {activeTab === "transaction" && (
          <div className="section">
            <h3>💰 Transactions</h3>
            <p>Transaction details will appear here (to be connected to backend).</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Vendor;

