import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart = [] } = location.state || {};
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  const [paymentMethod, setPaymentMethod] = useState("");
  const [isPaid, setIsPaid] = useState(false);

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    setIsPaid(true);

    setTimeout(() => {
      const newOrder = {
        id: Date.now(),
        items: cart,
        total: totalAmount,
        method: paymentMethod,
        date: new Date().toLocaleString(),
        status: "Paid",
      };

      // Save order to localStorage for Order Status page
      const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
      localStorage.setItem("orders", JSON.stringify([...existingOrders, newOrder]));

      alert("Payment Successful! 🎉 Redirecting to Order Status...");
      navigate("/user", { state: { showOrderStatus: true } });
    }, 1500);
  };

  return (
    <div className="payment-container">
      <h2>💳 Payment Page</h2>

      {cart.length === 0 ? (
        <p className="empty-msg">No items to pay for.</p>
      ) : (
        <>
          <table className="payment-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price (₹)</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.price}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="total">Total: ₹{totalAmount}</h3>

          <div className="payment-method">
            <h4>Select Payment Method:</h4>
            <label>
              <input
                type="radio"
                value="upi"
                name="payment"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              UPI
            </label>
            <label>
              <input
                type="radio"
                value="card"
                name="payment"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>
            <label>
              <input
                type="radio"
                value="cash"
                name="payment"
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
          </div>

          <div className="button-row">
            <button
              className="confirm-btn"
              onClick={handlePayment}
              disabled={isPaid}
            >
              {isPaid ? "Processing..." : "Confirm Payment"}
            </button>
            <button className="back-btn" onClick={() => navigate(-1)}>
              ← Back to Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Payment;
