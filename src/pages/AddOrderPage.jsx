import React, { useEffect, useState } from "react";
import axios from "axios";

function AddOrderPage() {
  const [menu, setMenu] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [table, setTable] = useState("");
  const [responseMsg, setResponseMsg] = useState("");

  useEffect(() => {
    axios.get("http://localhost:10000/api/menu")
      .then(res => setMenu(res.data));
  }, []);

  const handleItemToggle = (itemId) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const calcTotal = () => {
    return menu
      .filter(item => selectedItems.includes(item._id))
      .reduce((sum, item) => sum + item.price, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResponseMsg("");
    if (!table || selectedItems.length === 0) {
      setResponseMsg("Select table and at least one menu item!");
      return;
    }
    try {
      await axios.post("http://localhost:10000/api/orders", {
        items: selectedItems,
        table: Number(table),
        total: calcTotal(),
      });
      setResponseMsg("Order placed successfully!");
      setSelectedItems([]);
      setTable("");
    } catch (err) {
      setResponseMsg("Error placing order.");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Place New Order</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <label>
          Table Number{" "}
          <input
            type="number"
            min="1"
            value={table}
            onChange={e => setTable(e.target.value)}
            required
            style={{ width: 80, marginRight: 20 }}
          />
        </label>
        <div>
          <strong>Select Menu Items:</strong>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "10px 0" }}>
            {menu.map(item => (
              <label key={item._id} style={{
                border: "1px solid #ddd",
                padding: 8,
                borderRadius: 5,
                background: selectedItems.includes(item._id) ? "#e6ffe6" : "#fff",
                minWidth: 130
              }}>
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item._id)}
                  onChange={() => handleItemToggle(item._id)}
                  style={{ marginRight: 6 }}
                />
                {item.name} (Ksh {item.price})
              </label>
            ))}
          </div>
        </div>
        <div style={{ margin: "10px 0" }}>
          <strong>Total:</strong> Ksh {calcTotal()}
        </div>
        <button type="submit" style={{ marginTop: 10 }}>Place Order</button>
      </form>
      <div style={{ color: responseMsg.startsWith("Order") ? "green" : "red" }}>{responseMsg}</div>
    </div>
  );
}

export default AddOrderPage;
