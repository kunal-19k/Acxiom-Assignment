import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./User.css";

const User = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("vendor");
  const [cart, setCart] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);
  const [guestList, setGuestList] = useState([
    { id: 1, name: "Rohit Sharma" },
    { id: 2, name: "Priya Mehta" },
  ]);

  // Vendor list
  const vendors = [
    { id: 1, name: "Decoration Service", price: 2000 },
    { id: 2, name: "Sound System", price: 3000 },
    { id: 3, name: "Food Catering", price: 5000 },
    { id: 4, name: "Lighting Setup", price: 1500 },
  ];

  // Load order status from localStorage (after payment)
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrderStatus(savedOrders);

    // If redirected from payment page, show order status tab
    if (location.state?.showOrderStatus) {
      setActiveTab("order");
    }
  }, [location.state]);

  // Add vendor to cart
  const handleAddToCart = (vendor) => {
    setCart([...cart, vendor]);
    alert(`${vendor.name} added to cart`);
  };

  // Navigate to payment page
  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/payment", { state: { cart } });
  };

  // Guest List Functions
  const handleAddGuest = () => {
    const name = prompt("Enter guest name:");
    if (name && name.trim() !== "") {
      const newGuest = { id: Date.now(), name };
      setGuestList([...guestList, newGuest]);
      alert(`${name} added to guest list.`);
    } else {
      alert("Guest name cannot be empty!");
    }
  };

  const handleEditGuest = (id) => {
    const updatedName = prompt("Enter updated guest name:");
    if (updatedName && updatedName.trim() !== "") {
      setGuestList((prev) =>
        prev.map((g) => (g.id === id ? { ...g, name: updatedName } : g))
      );
      alert("Guest name updated!");
    } else {
      alert("Guest name cannot be empty!");
    }
  };

  const handleDeleteGuest = (id) => {
    if (window.confirm("Are you sure you want to remove this guest?")) {
      setGuestList((prev) => prev.filter((g) => g.id !== id));
      alert("Guest removed successfully.");
    }
  };

  // Logout Function
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user"); // optional if storing login data
      navigate("/"); // redirect to login page
    }
  };

  return (
    <div className="user-dashboard">
      <h1 className="dashboard-title">User Dashboard</h1>

      {/* Navigation Tabs */}
      <div className="user-nav">
        <button
          className={activeTab === "vendor" ? "active" : ""}
          onClick={() => setActiveTab("vendor")}
        >
          Vendor
        </button>
        <button
          className={activeTab === "cart" ? "active" : ""}
          onClick={() => setActiveTab("cart")}
        >
          Cart ({cart.length})
        </button>
        <button
          className={activeTab === "guest" ? "active" : ""}
          onClick={() => setActiveTab("guest")}
        >
          Guest List
        </button>
        <button
          className={activeTab === "order" ? "active" : ""}
          onClick={() => setActiveTab("order")}
        >
          Order Status
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Content Area */}
      <div className="user-content">
        {/* Vendor Section */}
        {activeTab === "vendor" && (
          <div className="vendor-list">
            <h2>Available Vendors</h2>
            <ul>
              {vendors.map((v) => (
                <li key={v.id}>
                  <span>
                    {v.name} — ₹{v.price}
                  </span>
                  <button onClick={() => handleAddToCart(v)}>Add</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cart Section */}
        {activeTab === "cart" && (
          <div className="cart-section">
            <h2>Your Cart</h2>
            {cart.length === 0 ? (
              <p>No items added yet.</p>
            ) : (
              <ul>
                {cart.map((item, index) => (
                  <li key={index}>
                    {item.name} — ₹{item.price}
                  </li>
                ))}
              </ul>
            )}
            {cart.length > 0 && (
              <button className="proceed-btn" onClick={handlePayment}>
                Proceed to Payment
              </button>
            )}
          </div>
        )}

        {/* Guest List Section */}
        {activeTab === "guest" && (
          <div className="guest-section">
            <h2>Guest List</h2>
            <button className="add-btn" onClick={handleAddGuest}>
              + Add Guest
            </button>

            {guestList.length === 0 ? (
              <p>No guests added yet.</p>
            ) : (
              <ul className="guest-list">
                {guestList.map((guest) => (
                  <li key={guest.id}>
                    <span>{guest.name}</span>
                    <div>
                      <button
                        className="edit-btn"
                        onClick={() => handleEditGuest(guest.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteGuest(guest.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Order Status Section */}
        {activeTab === "order" && (
          <div className="order-section">
            <h2>Order Status</h2>
            {orderStatus.length === 0 ? (
              <p>No orders yet.</p>
            ) : (
              <ul className="order-list">
                {orderStatus.map((order) => (
                  <li key={order.id}>
                    <strong>Order ID:</strong> {order.id} <br />
                    <strong>Date:</strong> {order.date} <br />
                    <strong>Total:</strong> ₹{order.total} <br />
                    <strong>Payment:</strong> {order.method} <br />
                    <strong>Status:</strong>{" "}
                    <span className="status-paid">{order.status}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default User;
