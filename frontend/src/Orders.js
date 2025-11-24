import React, { useEffect, useState } from "react";
import { API } from "./api";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get("/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{padding:30}}>
      <h2>Orders</h2>
      <ul>
        {orders.length === 0 && <li>No orders found.</li>}
        {orders.map(order => (
          <li key={order._id}>
            <strong>Status:</strong> {order.status} |
            <strong> Table:</strong> {order.table} |
            <strong> Waiter:</strong> {order.waiter}
            <br/>
            <strong>Total:</strong> Ksh {order.total}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Orders;
