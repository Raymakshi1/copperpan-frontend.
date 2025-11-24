import React, { useEffect, useState } from "react";
import axios from "axios";

function MenuPage() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:10000/api/menu")
      .then(res => setMenu(res.data))
      .catch(() => setMenu([]));
  }, []);

  // Group menu items by category name
  const grouped = menu.reduce((acc, item) => {
    // Supports both string category (old data) and populated {name} (new)
    const cat = item.category?.name || item.category || "Uncategorized";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <div>
      <h1>CopperPanMICROS Menu</h1>
      {Object.keys(grouped).map(category => (
        <div key={category}>
          <h2>{category}</h2>
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            marginBottom: "2rem"
          }}>
            {grouped[category].map(item => (
              <div key={item._id}
                   style={{ border: "1px solid #ccc", padding: "1rem", width: "220px", borderRadius: "8px", background: "#fafbfc" }}>
                <img
                  src={`http://localhost:10000/images/${item.image || "default.jpg"}`}
                  alt={item.name}
                  style={{ width: "200px", height: "140px", objectFit: "cover", borderRadius: "6px" }}
                />
                <h3>{item.name}</h3>
                <p style={{ fontWeight: 600, margin: 0 }}>Ksh {item.price}</p>
                <p style={{ margin: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MenuPage;
