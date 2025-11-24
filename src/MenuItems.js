import React, { useEffect, useState } from "react";
import { API } from "./api";

function MenuItems() {
  const [menus, setMenus] = useState([]);
  useEffect(() => {
    API.get("/menu-items")
      .then((res) => setMenus(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{padding:30}}>
      <h2>Menu Items</h2>
      <ul>
        {menus.length === 0 && <li>No menu items found.</li>}
        {menus.map(item => (
          <li key={item._id}>
            <strong>{item.name}</strong> – {item.category} – Ksh {item.price}  
            <br/>
            <small>{item.description}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MenuItems;
