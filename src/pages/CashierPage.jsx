import React, { useEffect, useState } from "react";
import axios from "axios";

function CashierPage() {
  const [orders, setOrders] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  useEffect(() => {
    axios.get("http://localhost:10000/api/orders")
      .then(res => {
        // Filter only completed orders (ready to pay)
        const completed = res.data.filter(o => o.status === "Completed");
        setOrders(completed);
      });
  }, [refresh]);

  const processPayment = async (orderId, total) => {
    await axios.patch(`http://localhost:10000/api/orders/${orderId}`, {
      status: "Paid",
      paymentMethod,
      paidAt: new Date()
    });
    setRefresh(x => !x);
    alert("Payment processed successfully!");
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h2>Cashier Station</h2>
      
      <div style={{ marginBottom: 20 }}>
        <label>Payment Method: </label>
        <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
          <option>Cash</option>
          <option>Card</option>
          <option>Mobile Money</option>
          <option>Cheque</option>
        </select>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0", fontWeight: "bold" }}>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Table</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Items</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Total (Ksh)</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order._id}>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{order.table}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>
                {order.items.map(item => item.name).join(", ")}
              </td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{order.total}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>
                <button 
                  onClick={() => processPayment(order._id, order.total)}
                  style={{ background: "green", color: "white", padding: "6px 12px", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                  Process Payment
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && <p>No completed orders ready for payment.</p>}
    </div>
  );
}

export default CashierPage;
