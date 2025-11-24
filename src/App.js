import React, { useState } from "react";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Tables from "./Tables";
import MenuItems from "./MenuItems";
import Orders from "./Orders";
import AddMenuItem from "./AddMenuItem";
import AddOrderPage from "./pages/AddOrderPage";
import MenuPage from "./pages/MenuPage";
import KitchenDashboard from "./pages/KitchenDashboard";
import CashierPage from "./pages/CashierPage";
import SalesReportPage from "./pages/SalesReportPage";
import logo from "./assets/logo.jpeg";

function Home({ user, onLogout }) {
  return (
    <div style={{ padding: 30, textAlign: "center" }}>
      <img
        src={logo}
        alt="Copper Pan Restaurant Logo"
        style={{
          height: "80px",
          marginBottom: "16px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px #ccc",
        }}
      />
      <h1>Copper Pan Restaurant MICROS</h1>
      <p>Welcome to the POS System!</p>
      <nav style={{ margin: "18px 0" }}>
        <Link to="/tables">Tables</Link> |{" "}
        <Link to="/menu-items">Menu Items</Link> |{" "}
        <Link to="/orders">Orders</Link> |{" "}
        <Link to="/add-menu-item">Add Menu Item</Link> |{" "}
        <Link to="/add-order">Add Order</Link> |{" "}
        <Link to="/menu">Menu</Link> |{" "}
        <Link to="/kitchen">Kitchen</Link> |{" "}
        <Link to="/cashier">Cashier</Link> |{" "}
        <Link to="/sales">Sales Reports</Link>
      </nav>
    </div>
  );
}

function App() {
  // TEMPORARY: Skip login, set user directly
  const [user] = useState({ name: "Admin", role: "Admin" });

  return (
    <BrowserRouter>
      <Home user={user} />
      <Routes>
        <Route path="/tables" element={<Tables />} />
        <Route path="/menu-items" element={<MenuItems />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/add-menu-item" element={<AddMenuItem />} />
        <Route path="/add-order" element={<AddOrderPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/kitchen" element={<KitchenDashboard />} />
        <Route path="/cashier" element={<CashierPage />} />
        <Route path="/sales" element={<SalesReportPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
