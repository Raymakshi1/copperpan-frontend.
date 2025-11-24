import React, { useEffect, useState } from "react";
import axios from "axios";

const STATUS_COLORS = {
  Pending: "#fffbe6",
  Preparing: "#e6f7ff",
  Completed: "#e6ffe6",
};

function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const [refresh, setRefresh] = useState(false);

  // Fetch all orders with items populated
  useEffect(() => {
    axios.get("http://localhost:10000/api/orders")
      .then(res => setOrders(res.data));
  }, [refresh]);

  // Helper for updating status
  const updateStatus = async (orderId, newStatus) => {
    await axios.patch(`http://localhost:10000/api/orders/${orderId}`, {
      status: newStatus
    });
    setRefresh(x => !x); // trigger reload
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h2>Kitchen Dashboard</h2>
      {orders.map(order => (
        <div
          key={order._id}
          style={{
            background: STATUS_COLORS[order.status] || "#fff",
            border: "1px solid #ccc",
            borderRadius: "8px",
            marginBottom: "16px",
            padding: "14px 18px"
          }}
        >
          <strong>Order #{order._id.slice(-5).toUpperCase()}</strong><br />
          Table: <b>{order.table}</b><br />
          Status: <b>{order.status}</b><br />
          <ul>
            {order.items.map((item, i) => (
              <li key={i}>{item.name} (Ksh {item.price})</li>
            ))}
          </ul>
          {order.status !== "Completed" && (
            <div style={{ marginTop: 7 }}>
              {order.status !== "Preparing" && (
                <button onClick={() => updateStatus(order._id, "Preparing")}>
                  Mark as Preparing
                </button>
              )}
              {" "}
              <button onClick={() => updateStatus(order._id, "Completed")}>
                Mark as Completed
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default KitchenDashboard;
