import React, { useEffect, useState } from "react";
import axios from "axios";

function SalesReportPage() {
  const [orders, setOrders] = useState([]);
  const [dateFilter, setDateFilter] = useState("today");
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    avgOrderValue: 0,
    topItems: []
  });

  useEffect(() => {
    axios.get("http://localhost:10000/api/orders")
      .then(res => {
        const paidOrders = res.data.filter(o => o.status === "Paid");
        setOrders(paidOrders);
        calculateStats(paidOrders);
      });
  }, [dateFilter]);

  const calculateStats = (paidOrders) => {
    const totalSales = paidOrders.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = paidOrders.length;
    const avgOrderValue = totalOrders > 0 ? (totalSales / totalOrders).toFixed(2) : 0;

    // Count item frequency
    const itemCount = {};
    paidOrders.forEach(order => {
      order.items.forEach(item => {
        itemCount[item.name] = (itemCount[item.name] || 0) + 1;
      });
    });

    const topItems = Object.entries(itemCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    setStats({ totalSales, totalOrders, avgOrderValue, topItems });
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
      <h2>Sales Reports</h2>

      <div style={{ marginBottom: 20 }}>
        <label>Filter by: </label>
        <select value={dateFilter} onChange={e => setDateFilter(e.target.value)}>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="all">All Time</option>
        </select>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 15, marginBottom: 30 }}>
        <div style={{ background: "#e6f3ff", padding: 20, borderRadius: 8, textAlign: "center" }}>
          <h3>Total Sales</h3>
          <p style={{ fontSize: 28, fontWeight: "bold", color: "#0066cc" }}>Ksh {stats.totalSales}</p>
        </div>
        <div style={{ background: "#e6ffe6", padding: 20, borderRadius: 8, textAlign: "center" }}>
          <h3>Orders Count</h3>
          <p style={{ fontSize: 28, fontWeight: "bold", color: "#009900" }}>{stats.totalOrders}</p>
        </div>
        <div style={{ background: "#fff9e6", padding: 20, borderRadius: 8, textAlign: "center" }}>
          <h3>Avg Order Value</h3>
          <p style={{ fontSize: 28, fontWeight: "bold", color: "#ff9900" }}>Ksh {stats.avgOrderValue}</p>
        </div>
      </div>

      <h3>Top 5 Selling Items</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0", fontWeight: "bold" }}>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Item Name</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Times Sold</th>
          </tr>
        </thead>
        <tbody>
          {stats.topItems.map((item, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{item.name}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{item.count}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {stats.topItems.length === 0 && <p>No sales data available.</p>}

      <h3 style={{ marginTop: 30 }}>Recent Transactions</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0", fontWeight: "bold" }}>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Table</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Items</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Total (Ksh)</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Payment Method</th>
          </tr>
        </thead>
        <tbody>
          {orders.slice(0, 10).map(order => (
            <tr key={order._id}>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{order.table}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>
                {order.items.map(i => i.name).join(", ")}
              </td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{order.total}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{order.paymentMethod || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesReportPage;
