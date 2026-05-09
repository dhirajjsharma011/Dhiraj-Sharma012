import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styling/account.css"

const API_BASE_URL = "http://localhost:5533";

const statusTextMap = {
  pending: "Awaiting admin decision",
  confirmed: "Confirmed by Aryan",
  rejected: "Your order Sucessfully unsucessfull",
};

const Account = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user?._id) return;

      try {
        const res = await axios.get(`${API_BASE_URL}/api/orders/user/${user._id}`);
        setOrders(res.data.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, [user?._id]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <section className="u-dash-viewport">
      <div className="u-dash-layout">
        <aside className="u-dash-panel">
          <div className="u-dash-user-head">
            <div className="u-dash-avatar-wrapper">
              <div className="u-dash-avatar-circle">
                <span className="u-dash-user-icon">U</span>
              </div>
            </div>

            <div className="u-dash-user-meta">
              <h4 className="u-dash-user-name">{user?.name || "User"}</h4>
              <p className="u-dash-user-email">{user?.email || "No Email"}</p>

              <button className="u-dash-logout-trigger" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          </div>

          <nav className="u-dash-menu">
            <div className="u-dash-menu-link u-dash-menu-link--active">
              <span className="u-dash-link-text">My Orders</span>
            </div>
          </nav>
        </aside>

        <main className="u-dash-main">
          <h2 className="u-dash-title">MY ORDERS</h2>

          {orders.length === 0 ? (
            <div className="u-order-empty">No orders placed yet.</div>
          ) : (
            <div className="u-order-stack">
              {orders.map((order) => (
                <div className="u-order-item-card" key={order._id}>
                  <div className="u-order-info-area">
                    <p className="u-order-timestamp">
                      Order Date:{" "}
                      <span className="u-order-date-highlight">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </p>
                    <h3 className="u-order-serial-no">Order # {order.orderNumber}</h3>

                    <div className="u-order-btn-group">
                      <button
                        className={`u-btn-status-info u-btn-status-${order.status}`}
                      >
                        {statusTextMap[order.status]}
                      </button>
                    </div>

                    <div className="u-order-summary">
                      <p>
                        <strong>Total:</strong> Rs. {order.totalAmount}
                      </p>
                      <p>
                        <strong>Address:</strong> {order.address.houseNumber},{" "}
                        {order.address.streetName}, {order.address.area},{" "}
                        {order.address.landmark ? `${order.address.landmark}, ` : ""}
                        {order.address.city}
                      </p>
                      <p>
                        <strong>Items:</strong>{" "}
                        {order.items
                          .map((item) => `${item.itemName} x ${item.quantity}`)
                          .join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </section>
  );
};

export default Account;
