import React from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Tables from "./Tables";
import MenuItems from "./MenuItems";
import Orders from "./Orders";
import AddMenuItem from "./AddMenuItem";
import AddOrder from "./AddOrder";
import logo from "./assets/logo.jpeg"; // This is the image import!

// Main home/nav component
function Home() {
  return (
    <div style={{ padding: 30, textAlign: "center" }}>
      <img
        src={logo}
        alt="Copper Pan Restaurant Logo"
        style={{
          height: "80px",
          marginBottom: "16px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px #ccc"
        }}
      />
      <h1>Copper Pan Restaurant</h1>
      <p>
        Welcome! Use the links to view tables, menu items, orders, or add new items/orders.
      </p>
      <nav style={{ margin: "18px 0" }}>
        <Link to="/tables">Tables</Link> |{" "}
        <Link to="/menu-items">Menu Items</Link> |{" "}
        <Link to="/orders">Orders</Link> |{" "}
        <Link to="/add-menu-item">Add Menu Item</Link> |{" "}
        <Link to="/add-order">Add Order</Link>
      </nav>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Home />
      <Routes>
        <Route path="/tables" element={<Tables />} />
        <Route path="/menu-items" element={<MenuItems />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/add-menu-item" element={<AddMenuItem />} />
        <Route path="/add-order" element={<AddOrder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
