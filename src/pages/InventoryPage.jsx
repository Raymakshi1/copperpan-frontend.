import React, { useEffect, useState } from "react";
import axios from "axios";

function InventoryPage() {
  const [inventory, setInventory] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [newItem, setNewItem] = useState({ itemName: "", quantity: 0, minStock: 5 });
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    // Fetch all inventory
    axios.get("http://localhost:10000/api/inventory")
      .then(res => setInventory(res.data));

    // Fetch low stock items
    axios.get("http://localhost:10000/api/inventory/alerts/low-stock")
      .then(res => setLowStock(res.data));
  }, [refresh]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:10000/api/inventory", newItem);
      setNewItem({ itemName: "", quantity: 0, minStock: 5 });
      setRefresh(!refresh);
    } catch (err) {
      alert("Error adding inventory item");
    }
  };

  const handleUpdateStock = async (id, newQty) => {
    try {
      await axios.patch(`http://localhost:10000/api/inventory/${id}`, { quantity: newQty });
      setRefresh(!refresh);
    } catch (err) {
      alert("Error updating stock");
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
      <h2>Inventory Management</h2>

      {/* Low Stock Alerts */}
      {lowStock.length > 0 && (
        <div style={{ background: "#ffe6e6", border: "2px solid red", padding: 15, borderRadius: 8, marginBottom: 20 }}>
          <h3 style={{ color: "red" }}>⚠️ Low Stock Items ({lowStock.length})</h3>
          {lowStock.map(item => (
            <p key={item._id}>
              <strong>{item.itemName}</strong>: {item.quantity} remaining (Min: {item.minStock})
            </p>
          ))}
        </div>
      )}

      {/* Add New Inventory Item */}
      <div style={{ background: "#f9f9f9", padding: 15, borderRadius: 8, marginBottom: 20 }}>
        <h3>Add Inventory Item</h3>
        <form onSubmit={handleAddItem} style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Item Name"
            value={newItem.itemName}
            onChange={e => setNewItem({ ...newItem, itemName: e.target.value })}
            required
            style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd" }}
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newItem.quantity}
            onChange={e => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
            required
            style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd", width: 100 }}
          />
          <input
            type="number"
            placeholder="Min Stock"
            value={newItem.minStock}
            onChange={e => setNewItem({ ...newItem, minStock: Number(e.target.value) })}
            style={{ padding: 8, borderRadius: 4, border: "1px solid #ddd", width: 100 }}
          />
          <button type="submit" style={{ padding: "8px 15px", background: "green", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Add Item
          </button>
        </form>
      </div>

      {/* Inventory Table */}
      <h3>Current Stock Levels</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0", fontWeight: "bold" }}>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Item Name</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Current Stock</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Min Stock</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Status</th>
            <th style={{ border: "1px solid #ddd", padding: 10 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map(item => (
            <tr key={item._id}>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{item.itemName}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{item.quantity}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>{item.minStock}</td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>
                <span style={{ color: item.quantity <= item.minStock ? "red" : "green", fontWeight: "bold" }}>
                  {item.quantity <= item.minStock ? "🔴 LOW" : "🟢 OK"}
                </span>
              </td>
              <td style={{ border: "1px solid #ddd", padding: 10 }}>
                <button
                  onClick={() => handleUpdateStock(item._id, item.quantity + 10)}
                  style={{ marginRight: 5, padding: "4px 8px", background: "blue", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                  +10
                </button>
                <button
                  onClick={() => handleUpdateStock(item._id, Math.max(0, item.quantity - 1))}
                  style={{ padding: "4px 8px", background: "orange", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}
                >
                  -1
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {inventory.length === 0 && <p>No inventory items yet.</p>}
    </div>
  );
}

export default InventoryPage;
