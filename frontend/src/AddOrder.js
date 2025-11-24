import React, { useState, useEffect } from "react";
import { API } from "./api";

function AddOrder() {
  const [tables, setTables] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    table: "",
    waiter: "",
    status: "pending",
    total: "",
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("/tables").then(res => setTables(res.data));
    API.get("/users").then(res => setUsers(res.data));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    API.post("/orders", {
      ...form,
      total: Number(form.total)
    })
      .then(() => setMsg("Order placed!"))
      .catch(() => setMsg("Error placing order"));
  }

  return (
    <div style={{padding:30}}>
      <h2>Add Order</h2>
      <form onSubmit={handleSubmit}>
        <label>Table:</label>
        <select name="table" value={form.table} onChange={handleChange} required>
          <option value="">Select Table</option>
          {tables.map(t => (
            <option key={t._id} value={t._id}>Table {t.tableNumber}</option>
          ))}
        </select>
        <br/>
        <label>Waiter:</label>
        <select name="waiter" value={form.waiter} onChange={handleChange} required>
          <option value="">Select Waiter</option>
          {users.map(u => (
            <option key={u._id} value={u._id}>{u.name}</option>
          ))}
        </select>
        <br/>
        <label>Status:</label>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="served">Served</option>
          <option value="completed">Completed</option>
        </select>
        <br/>
        <input name="total" type="number" placeholder="Total Amount" value={form.total} onChange={handleChange} required/>
        <br/>
        <button type="submit">Place Order</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}

export default AddOrder;
